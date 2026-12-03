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

type Continent = "EK" | "Kalimdor";

const ZONE_CONTINENT: Record<string, Continent> = {
  // Eastern Kingdoms
  "Alterac Mountains": "EK",
  "Arathi Highlands": "EK",
  Badlands: "EK",
  "Blasted Lands": "EK",
  "Burning Steppes": "EK",
  "Deadwind Pass": "EK",
  "Dun Morogh": "EK",
  Duskwood: "EK",
  "Eastern Plaguelands": "EK",
  "Elwynn Forest": "EK",
  "Hillsbrad Foothills": "EK",
  Ironforge: "EK",
  "Loch Modan": "EK",
  "Redridge Mountains": "EK",
  Riverglades: "EK",
  "Searing Gorge": "EK",
  "Silverpine Forest": "EK",
  "Stormwind City": "EK",
  "Stranglethorn Vale": "EK",
  "Swamp of Sorrows": "EK",
  "The Hinterlands": "EK",
  "Tirisfal Glades": "EK",
  Undercity: "EK",
  "Western Plaguelands": "EK",
  Westfall: "EK",
  Wetlands: "EK",
  "Zephras Isle": "Kalimdor",

  // Kalimdor
  Ashenvale: "Kalimdor",
  Azshara: "Kalimdor",
  Darkshore: "Kalimdor",
  Darnassus: "Kalimdor",
  Desolace: "Kalimdor",
  Durotar: "Kalimdor",
  "Dustwallow Marsh": "Kalimdor",
  Felwood: "Kalimdor",
  Feralas: "Kalimdor",
  Moonglade: "Kalimdor",
  Mulgore: "Kalimdor",
  Orgrimmar: "Kalimdor",
  Silithus: "Kalimdor",
  "Stonetalon Mountains": "Kalimdor",
  Tanaris: "Kalimdor",
  Teldrassil: "Kalimdor",
  "The Barrens": "Kalimdor",
  "Thousand Needles": "Kalimdor",
  "Thunder Bluff": "Kalimdor",
  "Un'Goro Crater": "Kalimdor",
  Winterspring: "Kalimdor",
};

const SOUTHERN_KALIMDOR_ZONES = new Set([
  "Dustwallow Marsh",
  "Tanaris",
  "Feralas",
  "Thousand Needles",
  "Un'Goro Crater",
  "Silithus",
  "The Barrens",
  "Mulgore",
  "Thunder Bluff",
  "Desolace",
]);

const NORTHERN_EK_ZONES = new Set([
  "Tirisfal Glades",
  "Undercity",
  "Silverpine Forest",
  "Hillsbrad Foothills",
  "Alterac Mountains",
  "Western Plaguelands",
  "Eastern Plaguelands",
  "The Hinterlands",
  "Arathi Highlands",
]);

/**
 * Zones registered in RXPGuides/DB/forever/db.lua `addon.mapId`.
 * Custom zones not yet registered there (e.g. Riverglades) still render with full
 * coordinates on Web & TomTom, while Lua safely emits a text location line instead
 * of an invalid `.goto` that would trigger an RXP parser error.
 */
const RXP_SUPPORTED_ZONES = new Set(
  Object.keys(ZONE_CONTINENT).filter((z) => z !== "Riverglades")
);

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
  return Number.isInteger(value) ? value.toFixed(1) : String(value);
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
 * Format 1: Compact one-line web step (never emits rxpOnly travel steps).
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
        if (step.target && step.name && step.name !== step.target) {
          actionClause = `Talk to ${step.target} — ${step.name}`;
        } else {
          actionClause = `Talk to ${step.target ?? step.name}`;
        }
        break;
      case "Complete":
        actionClause = step.target
          ? `Complete ${step.name} (${step.target})`
          : `Complete ${step.name}`;
        break;
      case "Fly":
        actionClause = step.flyTo
          ? `Fly to ${step.flyTo}`
          : `Fly to ${step.name}`;
        break;
      case "Travel":
        actionClause = step.name;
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
 * Format 2: TomTom `/way` line (never emits rxpOnly travel steps).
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
 * Generates faction-aware boat/zeppelin bridge step(s) for Format 3 (RXPGuides Lua)
 * whenever consecutive steps cross between Eastern Kingdoms and Kalimdor without
 * an explicit `rxpOnly` crossing step.
 */
function buildAutoContinentBridge(
  fromContinent: Continent,
  toContinent: Continent,
  destZone: string,
  effectiveFaction: "Alliance" | "Horde" | "Both"
): string[] {
  const bridges: string[] = [];

  const addAllianceBridge = () => {
    const tag = effectiveFaction === "Both" ? "    << Alliance\n" : "";
    if (fromContinent === "EK" && toContinent === "Kalimdor") {
      if (SOUTHERN_KALIMDOR_ZONES.has(destZone)) {
        const skips = Array.from(new Set(["Dustwallow Marsh", destZone]))
          .map((z) => `    .zoneskip ${z}`)
          .join("\n");
        bridges.push(
          `step\n${tag}    .goto Wetlands,4.70,57.20,15\n    >>Take the southern dock boat in Menethil Harbor to Theramore Isle (Dustwallow Marsh) on your way to ${destZone}.\n    .zone Dustwallow Marsh >> Take the boat to Theramore Isle\n${skips}`
        );
      } else {
        const skips = Array.from(new Set(["Darkshore", destZone]))
          .map((z) => `    .zoneskip ${z}`)
          .join("\n");
        bridges.push(
          `step\n${tag}    .goto Wetlands,4.61,57.26,15\n    >>Take the northern dock boat in Menethil Harbor to Auberdine (Darkshore) on your way to ${destZone}.\n    .zone Darkshore >> Take the boat to Auberdine\n${skips}`
        );
      }
    } else if (fromContinent === "Kalimdor" && toContinent === "EK") {
      const skips = Array.from(new Set(["Wetlands", destZone]))
        .map((z) => `    .zoneskip ${z}`)
        .join("\n");
      bridges.push(
        `step\n${tag}    .goto Dustwallow Marsh,71.60,56.50,15\n    >>Take the Theramore boat (or Auberdine boat at Darkshore 32.4, 43.8 / Hearthstone) back to Menethil Harbor in Eastern Kingdoms on your way to ${destZone}.\n    .zone Wetlands >> Travel back to Eastern Kingdoms\n${skips}`
      );
    }
  };

  const addHordeBridge = () => {
    const tag = effectiveFaction === "Both" ? "    << Horde\n" : "";
    if (fromContinent === "EK" && toContinent === "Kalimdor") {
      const skips = Array.from(new Set(["Durotar", "Orgrimmar", destZone]))
        .map((z) => `    .zoneskip ${z}`)
        .join("\n");
      bridges.push(
        `step\n${tag}    .goto Stranglethorn Vale,31.30,30.10,20\n    >>Take the Grom'gol zeppelin (or Undercity zeppelin at Tirisfal Glades 60.7, 58.8) back to Orgrimmar in Kalimdor on your way to ${destZone}.\n    .zone Durotar >> Take the zeppelin to Orgrimmar\n${skips}`
      );
    } else if (fromContinent === "Kalimdor" && toContinent === "EK") {
      if (NORTHERN_EK_ZONES.has(destZone)) {
        const skips = Array.from(new Set(["Tirisfal Glades", destZone]))
          .map((z) => `    .zoneskip ${z}`)
          .join("\n");
        bridges.push(
          `step\n${tag}    .goto Durotar,50.80,13.80,20\n    >>Take the Orgrimmar zeppelin tower to Undercity (Tirisfal Glades) on your way to ${destZone}.\n    .zone Tirisfal Glades >> Take the zeppelin to Undercity\n${skips}`
        );
      } else {
        const skips = Array.from(new Set(["Stranglethorn Vale", destZone]))
          .map((z) => `    .zoneskip ${z}`)
          .join("\n");
        bridges.push(
          `step\n${tag}    .goto Durotar,50.60,12.60,20\n    >>Take the Orgrimmar zeppelin tower to Grom'gol Base Camp (Stranglethorn Vale) on your way to ${destZone}.\n    .zone Stranglethorn Vale >> Take the zeppelin to Grom'gol\n${skips}`
        );
      }
    }
  };

  if (effectiveFaction === "Alliance" || effectiveFaction === "Both") {
    addAllianceBridge();
  }
  if (effectiveFaction === "Horde" || effectiveFaction === "Both") {
    addHordeBridge();
  }

  return bridges;
}

function renderLuaStep(step: RawGuideStep): string {
  const lines: string[] = ["step"];

  if (step.optional) {
    lines.push(`    #optional`);
  }
  if (step.factionOnly) {
    lines.push(`    << ${step.factionOnly}`);
  }

  if (step.extraWaypoints && step.extraWaypoints.length > 0) {
    for (const wp of step.extraWaypoints) {
      if (!RXP_SUPPORTED_ZONES.has(wp.zone)) continue;
      const radius = wp.radius ?? 30;
      lines.push(
        `    .goto ${wp.zone},${formatLuaCoord(wp.x)},${formatLuaCoord(wp.y)},${radius},0`
      );
    }
  }

  if (RXP_SUPPORTED_ZONES.has(step.zone)) {
    lines.push(
      `    .goto ${step.zone},${formatLuaCoord(step.x)},${formatLuaCoord(step.y)}`
    );
  } else {
    lines.push(
      `    >>|cRXP_WARN_Custom Zone Location:|r ${toAscii(step.zone)} (${formatCoord(step.x)}, ${formatCoord(step.y)})`
    );
  }

  const summaryAscii = toAscii(formatCompactWebSummary(step));
  lines.push(`    >>${summaryAscii}`);

  if (step.tip) {
    lines.push(`    >>|cRXP_WARN_Tip:|r ${toAscii(step.tip)}`);
  }

  const nameAscii = toAscii(step.name);

  if (step.flyTo) {
    lines.push(`    .fly ${toAscii(step.flyTo)} >> Fly to ${toAscii(step.flyTo)}`);
  } else if (step.zoneTarget) {
    lines.push(`    .zone ${toAscii(step.zoneTarget)} >> ${nameAscii}`);
  } else if (typeof step.questId === "number") {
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

  if (step.zoneskip && step.zoneskip.length > 0) {
    for (const skipZone of step.zoneskip) {
      lines.push(`    .zoneskip ${skipZone}`);
    }
  }

  if (step.target) {
    lines.push(`    .target ${toAscii(step.target)}`);
  }

  return lines.join("\n");
}

/**
 * Format 3: RXPGuides Lua script compiled from structured RawGuide steps.
 * Includes explicit `rxpOnly` steps AND auto-injects continent crossing bridges
 * so in-game arrows stay active across Eastern Kingdoms <-> Kalimdor transitions.
 */
function buildRxpLua(guide: RawGuide): { lua: string; luaStepCount: number } {
  const guideName = toAscii(guide.title);
  const headerLines: string[] = [
    `RXPGuides.RegisterGuide("ForeverRoutes", [[`,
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

  // Track last known continent independently per faction lane so Both-faction
  // guides with << Alliance / << Horde branches never trigger false bridges.
  let allianceContinent: Continent | undefined;
  let hordeContinent: Continent | undefined;

  for (const step of guide.steps) {
    const stepContinent = ZONE_CONTINENT[step.zone];
    const targetContinent = step.zoneTarget
      ? ZONE_CONTINENT[step.zoneTarget]
      : stepContinent;

    if (stepContinent && !step.rxpOnly) {
      if (step.factionOnly === "Alliance") {
        if (allianceContinent && allianceContinent !== stepContinent) {
          stepBlocks.push(
            ...buildAutoContinentBridge(
              allianceContinent,
              stepContinent,
              step.zone,
              "Alliance"
            )
          );
        }
      } else if (step.factionOnly === "Horde") {
        if (hordeContinent && hordeContinent !== stepContinent) {
          stepBlocks.push(
            ...buildAutoContinentBridge(
              hordeContinent,
              stepContinent,
              step.zone,
              "Horde"
            )
          );
        }
      } else {
        const allianceNeedsBridge =
          (guide.faction === "Alliance" || guide.faction === "Both") &&
          allianceContinent !== undefined &&
          allianceContinent !== stepContinent;
        const hordeNeedsBridge =
          (guide.faction === "Horde" || guide.faction === "Both") &&
          hordeContinent !== undefined &&
          hordeContinent !== stepContinent;

        if (
          allianceNeedsBridge &&
          hordeNeedsBridge &&
          allianceContinent &&
          allianceContinent === hordeContinent
        ) {
          stepBlocks.push(
            ...buildAutoContinentBridge(
              allianceContinent,
              stepContinent,
              step.zone,
              "Both"
            )
          );
        } else {
          if (allianceNeedsBridge && allianceContinent) {
            stepBlocks.push(
              ...buildAutoContinentBridge(
                allianceContinent,
                stepContinent,
                step.zone,
                guide.faction === "Both" ? "Both" : "Alliance"
              ).filter((b) => guide.faction !== "Both" || b.includes("<< Alliance"))
            );
          }
          if (hordeNeedsBridge && hordeContinent) {
            stepBlocks.push(
              ...buildAutoContinentBridge(
                hordeContinent,
                stepContinent,
                step.zone,
                guide.faction === "Both" ? "Both" : "Horde"
              ).filter((b) => guide.faction !== "Both" || b.includes("<< Horde"))
            );
          }
        }
      }
    }

    stepBlocks.push(renderLuaStep(step));

    const resultingContinent = targetContinent ?? stepContinent;
    if (resultingContinent) {
      if (step.factionOnly === "Alliance") {
        allianceContinent = resultingContinent;
      } else if (step.factionOnly === "Horde") {
        hordeContinent = resultingContinent;
      } else {
        if (guide.faction === "Alliance" || guide.faction === "Both") {
          allianceContinent = resultingContinent;
        }
        if (guide.faction === "Horde" || guide.faction === "Both") {
          hordeContinent = resultingContinent;
        }
      }
    }
  }

  const closingLine =
    guide.faction === "Alliance" || guide.faction === "Horde"
      ? `]], "${guide.faction}")`
      : `]])`;

  return {
    lua: `${headerLines.join("\n")}${stepBlocks.join("\n\n")}\n${closingLine}\n`,
    luaStepCount: stepBlocks.length,
  };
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
      throw new Error(
        `Invalid slug "${guide.slug}". Use lowercase letters, digits, and hyphens.`
      );
    }
    if (seenSlugs.has(guide.slug)) {
      throw new Error(`Duplicate guide slug detected: "${guide.slug}".`);
    }
    seenSlugs.add(guide.slug);

    const visibleSteps = guide.steps.filter((s) => !s.rxpOnly);
    if (visibleSteps.length === 0) {
      throw new Error(
        `Guide "${guide.slug}" must contain at least one non-rxpOnly web step.`
      );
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

    const webAndTomTomSteps = raw.steps.filter((step) => !step.rxpOnly);

    // Format 1: Compact one-line web steps (rxpOnly travel steps excluded)
    const webSteps: GeneratedGuideStep[] = webAndTomTomSteps.map((step) => ({
      id: step.id,
      summary: formatCompactWebSummary(step),
      zone: step.zone,
      coordinates: `${formatCoord(step.x)}, ${formatCoord(step.y)}`,
      ...(step.optional ? { optional: true } : {}),
      ...(step.factionOnly ? { factionOnly: step.factionOnly } : {}),
      ...(step.tip ? { tip: step.tip } : {}),
    }));

    // Format 2: Pre-formatted TomTom /way commands (rxpOnly travel steps excluded)
    const tomtomLines = webAndTomTomSteps.map((step) => formatTomTomLine(step));
    const tomtomWaypoints = tomtomLines.join("\n");

    // Format 3: Pre-built standalone RXPGuides .zip addon (includes rxpOnly + auto continent bridges)
    const { lua: luaSource, luaStepCount } = buildRxpLua(raw);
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
      `[build-guides] Built public/addons/${zipFileName} (Web/TomTom: ${webSteps.length} steps | RXP Lua: ${luaStepCount} steps | ${zipBuffer.length} bytes)`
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
