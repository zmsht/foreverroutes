import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import JSZip from "jszip";
import { allRawGuides } from "../src/data/raw/index.ts";
import type {
  GeneratedGuide,
  GeneratedGuideStep,
  RawGuide,
  RawGuideStep,
} from "../src/types/guide.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");
const ADDONS_OUT_DIR = path.join(ROOT_DIR, "public", "addons");
const GENERATED_TS_PATH = path.join(
  ROOT_DIR,
  "src",
  "data",
  "generatedGuides.ts"
);

const WOW_INTERFACE_VERSION = "16001";

function toAscii(text: string): string {
  return text
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\u2192/g, "->")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\r\n]+/g, " ")
    .trim();
}

function formatCoord(value: number): string {
  const fixed = Number.isInteger(value) ? value.toFixed(1) : String(value);
  return fixed;
}

function formatLuaCoord(value: number): string {
  return value.toFixed(2);
}

function toAddonFolderName(slug: string): string {
  const cleaned = slug
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 48);
  return `ForeverRoutes_${cleaned || "Guide"}`;
}

/**
 * Format 1: Compact one-line web step
 * e.g. "Accept Supply and Demand from Drizzlik in Booty Bay, Stranglethorn Vale (28.3, 77.6)"
 */
function formatCompactWebSummary(step: RawGuideStep): string {
  if (step.webSummary) return step.webSummary;

  const coords = `(${formatCoord(step.x)}, ${formatCoord(step.y)})`;
  const place = step.subzone ? `${step.subzone}, ${step.zone}` : step.zone;

  let actionClause: string;

  if (step.action === "Turn in" && step.alsoAcceptName) {
    actionClause = step.target
      ? `Turn in ${step.name} & Accept ${step.alsoAcceptName} at ${step.target}`
      : `Turn in ${step.name} & Accept ${step.alsoAcceptName}`;
  } else if (step.action === "Accept" && step.alsoAcceptName) {
    actionClause = step.target
      ? `Accept ${step.name} & ${step.alsoAcceptName} from ${step.target}`
      : `Accept ${step.name} & ${step.alsoAcceptName}`;
  } else {
    switch (step.action) {
      case "Accept":
      case "Loot":
      case "Pick Pocket":
      case "Farm":
        actionClause = step.target
          ? `${step.action} ${step.name} from ${step.target}`
          : `${step.action} ${step.name}`;
        break;
      case "Turn in":
      case "Deliver":
        actionClause = step.target
          ? `${step.action} ${step.name} to ${step.target}`
          : `${step.action} ${step.name}`;
        break;
      case "Talk to":
        actionClause = `Talk to ${step.target ?? step.name}`;
        break;
      case "Complete":
        actionClause = step.target
          ? `Complete ${step.name} (${step.target})`
          : `Complete ${step.name}`;
        break;
      case "Kill":
      case "Clear":
      default:
        actionClause = `${step.action} ${step.name}`;
        break;
    }
  }

  return `${actionClause} in ${place} ${coords}`;
}

/**
 * Format 2: TomTom `/way` line
 * e.g. "/way Stranglethorn Vale 28.3 77.6 Accept Supply and Demand (Drizzlik)"
 */
function formatTomTomLine(step: RawGuideStep): string {
  const xStr = formatCoord(step.x);
  const yStr = formatCoord(step.y);

  let label = step.tomtomLabel;
  if (!label) {
    if (step.action === "Turn in" && step.alsoAcceptName) {
      label = `Turn in ${step.name} / Accept ${step.alsoAcceptName}`;
    } else if (step.action === "Accept" && step.alsoAcceptName) {
      label = `Accept ${step.name} & ${step.alsoAcceptName}`;
    } else {
      label = `${step.action} ${step.name}`;
    }
    if (step.target && !label.includes(step.target)) {
      label = `${label} (${step.target})`;
    }
  }

  return `/way ${step.zone} ${xStr} ${yStr} ${toAscii(label)}`;
}

/**
 * Format 3: RXPGuides Lua script compiled from structured RawGuide steps.
 * Uses verified `.accept`/`.turnin`/`.complete`/`.collect` when `questId` is set,
 * and falls back cleanly to `.goto` + `.target` + `+text` steps when omitted.
 */
function buildRxpLua(guide: RawGuide): string {
  const guideName = toAscii(guide.title);
  const headerLines: string[] = [
    guide.faction === "Both"
      ? `RXPGuides.RegisterGuide("ForeverRoutes", [[`
      : `RXPGuides.RegisterGuide("ForeverRoutes", [[`,
    `#classic`,
    `#forever`,
  ];

  if (guide.faction === "Alliance" || guide.faction === "Horde") {
    headerLines.push(`<< ${guide.faction}`);
  }

  headerLines.push(
    `#version 1`,
    `#group ForeverRoutes`,
    `#name ${guideName}`,
    `#displayname ${guideName}`,
    ``
  );

  const stepBlocks: string[] = [];

  for (const step of guide.steps) {
    const lines: string[] = ["step"];

    if (step.optional) {
      lines.push(`    #optional`);
    }
    if (step.factionOnly) {
      lines.push(`    << ${step.factionOnly}`);
    }

    if (step.extraWaypoints && step.extraWaypoints.length > 0) {
      for (const wp of step.extraWaypoints) {
        const radius = wp.radius ?? 30;
        lines.push(
          `    .goto ${wp.zone},${formatLuaCoord(wp.x)},${formatLuaCoord(wp.y)},${radius},0`
        );
      }
    }

    lines.push(
      `    .goto ${step.zone},${formatLuaCoord(step.x)},${formatLuaCoord(step.y)}`
    );

    const summaryAscii = toAscii(formatCompactWebSummary(step));
    lines.push(`    >>${summaryAscii}`);

    if (step.tip) {
      lines.push(`    >>|cRXP_WARN_Tip:|r ${toAscii(step.tip)}`);
    }

    const nameAscii = toAscii(step.name);
    if (typeof step.questId === "number") {
      if (step.action === "Accept") {
        lines.push(`    .accept ${step.questId} >> Accept ${nameAscii}`);
      } else if (step.action === "Turn in" || step.action === "Deliver") {
        lines.push(`    .turnin ${step.questId} >> Turn in ${nameAscii}`);
      } else if (typeof step.completeObjective === "number") {
        lines.push(
          `    .complete ${step.questId},${step.completeObjective} >> ${step.action} ${nameAscii}`
        );
        if (typeof step.collectItemId === "number") {
          const qty = step.collectQty ?? 1;
          lines.push(`    .collect ${step.collectItemId},${qty},${step.questId},1`);
        }
      } else {
        lines.push(`    +${step.action} ${nameAscii}`);
      }
    } else {
      lines.push(`    +${step.action} ${nameAscii}`);
    }

    if (typeof step.alsoAcceptQuestId === "number" && step.alsoAcceptName) {
      lines.push(
        `    .accept ${step.alsoAcceptQuestId} >> Accept ${toAscii(step.alsoAcceptName)}`
      );
    }

    if (step.target) {
      lines.push(`    .target ${toAscii(step.target)}`);
    }

    stepBlocks.push(lines.join("\n"));
  }

  const closingLine =
    guide.faction === "Alliance" || guide.faction === "Horde"
      ? `]], "${guide.faction}")`
      : `]])`;

  return `${headerLines.join("\n")}${stepBlocks.join("\n\n")}\n${closingLine}\n`;
}

function buildToc(guide: RawGuide, folderName: string): string {
  return [
    `## Interface: ${WOW_INTERFACE_VERSION}`,
    `## Title: |cfff59e0bForeverRoutes|r - ${toAscii(guide.title)}`,
    `## Notes: ${toAscii(guide.description)}`,
    `## Author: ForeverRoutes`,
    `## Version: 1.0.0`,
    `## Dependencies: RXPGuides`,
    ``,
    `${folderName}.lua`,
    ``,
  ].join("\n");
}

function validateRawGuides(rawGuides: RawGuide[]): void {
  const seenSlugs = new Set<string>();

  for (const guide of rawGuides) {
    if (!/^[a-z0-9-]+$/.test(guide.slug)) {
      throw new Error(`Invalid slug "${guide.slug}". Use lowercase letters, digits, and hyphens.`);
    }
    if (seenSlugs.has(guide.slug)) {
      throw new Error(`Duplicate guide slug detected: "${guide.slug}".`);
    }
    seenSlugs.add(guide.slug);

    if (guide.steps.length === 0) {
      throw new Error(`Guide "${guide.slug}" must contain at least one step.`);
    }

    const seenStepIds = new Set<string>();
    for (const step of guide.steps) {
      if (seenStepIds.has(step.id)) {
        throw new Error(`Duplicate step id "${step.id}" in guide "${guide.slug}".`);
      }
      seenStepIds.add(step.id);

      if (
        !step.zone ||
        Number.isNaN(step.x) ||
        Number.isNaN(step.y) ||
        step.x < 0 ||
        step.x > 100 ||
        step.y < 0 ||
        step.y > 100
      ) {
        throw new Error(
          `Invalid zone or coordinates on step "${step.id}" in guide "${guide.slug}".`
        );
      }
    }
  }
}

async function buildAllGuides(): Promise<void> {
  validateRawGuides(allRawGuides);

  fs.mkdirSync(ADDONS_OUT_DIR, { recursive: true });

  const expectedZipFiles = new Set<string>();
  const generated: GeneratedGuide[] = [];

  for (const raw of allRawGuides) {
    const folderName = toAddonFolderName(raw.slug);
    const zipFileName = `${raw.slug}.zip`;
    const zipOutPath = path.join(ADDONS_OUT_DIR, zipFileName);
    expectedZipFiles.add(zipFileName);

    // Format 1: Compact one-line web steps
    const webSteps: GeneratedGuideStep[] = raw.steps.map((step) => ({
      id: step.id,
      summary: formatCompactWebSummary(step),
      zone: step.zone,
      coordinates: `${formatCoord(step.x)}, ${formatCoord(step.y)}`,
      ...(step.optional ? { optional: true } : {}),
      ...(step.factionOnly ? { factionOnly: step.factionOnly } : {}),
      ...(step.tip ? { tip: step.tip } : {}),
    }));

    // Format 2: Pre-formatted TomTom /way commands
    const tomtomLines = raw.steps.map((step) => formatTomTomLine(step));
    const tomtomWaypoints = tomtomLines.join("\n");

    // Format 3: Pre-built standalone RXPGuides .zip addon
    const luaSource = buildRxpLua(raw);
    const tocSource = buildToc(raw, folderName);

    const zip = new JSZip();
    const folder = zip.folder(folderName);
    if (!folder) {
      throw new Error(`Failed to initialize zip folder "${folderName}".`);
    }
    folder.file(`${folderName}.toc`, tocSource);
    folder.file(`${folderName}.lua`, luaSource);

    const zipBuffer = await zip.generateAsync({
      type: "nodebuffer",
      compression: "DEFLATE",
      compressionOptions: { level: 9 },
    });
    fs.writeFileSync(zipOutPath, zipBuffer);

    generated.push({
      slug: raw.slug,
      title: raw.title,
      description: raw.description,
      category: raw.category,
      faction: raw.faction,
      levelRange: raw.levelRange,
      zones: raw.zones,
      ...(raw.classes ? { classes: raw.classes } : {}),
      ...(raw.estimatedTime ? { estimatedTime: raw.estimatedTime } : {}),
      updatedAt: raw.updatedAt,
      quickFacts: raw.quickFacts,
      addonDownloadUrl: `/addons/${zipFileName}`,
      addonFileName: zipFileName,
      addonFolderName: folderName,
      tomtomWaypoints,
      waypointCount: tomtomLines.length,
      steps: webSteps,
    });

    console.log(
      `[build-guides] Built public/addons/${zipFileName} (${folderName}/, ${raw.steps.length} steps, ${zipBuffer.length} bytes)`
    );
  }

  // Prune stale .zip files no longer present in src/data/raw/
  for (const entry of fs.readdirSync(ADDONS_OUT_DIR)) {
    if (entry.endsWith(".zip") && !expectedZipFiles.has(entry)) {
      fs.unlinkSync(path.join(ADDONS_OUT_DIR, entry));
      console.log(`[build-guides] Removed stale archive public/addons/${entry}`);
    }
  }

  // Write src/data/generatedGuides.ts
  const generatedFileContent = `// AUTO-GENERATED BY scripts/build-guides.ts — DO NOT EDIT DIRECTLY.
// Edit source guides under src/data/raw/ and run \`npm run build-guides\`.

import type { GeneratedGuide } from "@/types/guide";
export type {
  GeneratedGuide,
  GeneratedGuideStep,
  GuideCategory,
  GuideFaction,
  GuideQuickFacts,
} from "@/types/guide";
export { GUIDE_CATEGORIES, GUIDE_FACTIONS } from "@/types/guide";

export const generatedGuides: GeneratedGuide[] = ${JSON.stringify(
    generated,
    null,
    2
  )};

export function getGuideBySlug(slug: string): GeneratedGuide | undefined {
  return generatedGuides.find((guide) => guide.slug === slug);
}

export function getRelatedGuides(
  currentGuide: GeneratedGuide,
  limit = 3
): GeneratedGuide[] {
  const candidates = generatedGuides.filter(
    (g) => g.slug !== currentGuide.slug
  );

  return candidates
    .sort((a, b) => {
      const aScore =
        (a.category === currentGuide.category ? 2 : 0) +
        (a.faction === currentGuide.faction || a.faction === "Both" ? 1 : 0);
      const bScore =
        (b.category === currentGuide.category ? 2 : 0) +
        (b.faction === currentGuide.faction || b.faction === "Both" ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, limit);
}
`;

  fs.writeFileSync(GENERATED_TS_PATH, generatedFileContent, "utf8");
  console.log(
    `[build-guides] Wrote src/data/generatedGuides.ts (${generated.length} guides)`
  );
}

buildAllGuides().catch((error) => {
  console.error("[build-guides] Build failed:", error);
  process.exit(1);
});
