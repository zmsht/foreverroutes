import JSZip from "jszip";
import type { Guide } from "@/data/guides";
import { SITE_CONFIG } from "@/lib/site";

function sanitizeIdentifier(input: string): string {
  return input
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 48) || "Guide";
}

function sanitizeTocLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function getGuideLuaFileName(guide: Guide): string {
  if (guide.luaFileName) {
    const cleaned = guide.luaFileName.replace(/[^a-zA-Z0-9._-]/g, "_");
    return cleaned.endsWith(".lua") ? cleaned : `${cleaned}.lua`;
  }
  return `${sanitizeIdentifier(guide.slug)}.lua`;
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Packages all published guides into a single RXP_ForeverRoutes/ addon archive
 * compatible with WoW: Forever (Interface: 16001) and the free base RXPGuides addon.
 */
export async function downloadMegaPackZip(guidesList: Guide[]): Promise<boolean> {
  if (guidesList.length === 0) {
    return false;
  }

  const zip = new JSZip();
  const rootName = SITE_CONFIG.megaPackFolderName;
  const rootFolder = zip.folder(rootName);

  if (!rootFolder) {
    throw new Error("Failed to initialize Mega Pack archive folder.");
  }

  const luaPaths: string[] = [];

  for (const guide of guidesList) {
    const fileName = getGuideLuaFileName(guide);
    const relativePath = `guides/${fileName}`;
    luaPaths.push(relativePath);
    rootFolder.file(relativePath, guide.rawLua.trim() + "\n");
  }

  const tocContent = [
    `## Interface: ${SITE_CONFIG.wowInterfaceVersion}`,
    `## Title: |cfff59e0bForeverRoutes|r — All-In-One Mega Pack`,
    `## Notes: Free custom RestedXP routes for World of Warcraft: Forever (${guidesList.length} guides included)`,
    `## Author: ForeverRoutes`,
    `## Version: 1.0.0`,
    `## Dependencies: RXPGuides`,
    ``,
    ...luaPaths,
    ``,
  ].join("\n");

  rootFolder.file(`${rootName}.toc`, tocContent);

  const readmeContent = [
    `ForeverRoutes — All-In-One Mega Pack`,
    `=====================================`,
    ``,
    `1. Make sure the free base RXPGuides addon is installed.`,
    `2. Extract the "${rootName}" folder into:`,
    `   ${SITE_CONFIG.addonInstallPath}`,
    `3. Launch WoW: Forever (or type /reload in chat) and open /rxp to select your route.`,
    ``,
    `Included Guides (${guidesList.length}):`,
    ...guidesList.map(
      (g, i) => `  ${i + 1}. ${g.title} (${g.faction}, ${g.levelRange})`
    ),
    ``,
  ].join("\n");

  rootFolder.file("README.txt", readmeContent);

  const blob = await zip.generateAsync({ type: "blob" });
  triggerBlobDownload(blob, `${rootName}_MegaPack.zip`);
  return true;
}

/**
 * Packages a single guide into a standalone RestedXP addon folder (.zip)
 * with Interface: 16001 and Dependencies: RXPGuides.
 */
export async function downloadSingleGuideZip(guide: Guide): Promise<string> {
  const zip = new JSZip();
  const folderName = `${SITE_CONFIG.megaPackFolderName}_${sanitizeIdentifier(guide.slug)}`;
  const addonFolder = zip.folder(folderName);

  if (!addonFolder) {
    throw new Error("Failed to initialize guide archive folder.");
  }

  const luaFileName = getGuideLuaFileName(guide);
  const tocContent = [
    `## Interface: ${SITE_CONFIG.wowInterfaceVersion}`,
    `## Title: |cfff59e0bForeverRoutes|r — ${sanitizeTocLine(guide.title)}`,
    `## Notes: ${sanitizeTocLine(guide.description)}`,
    `## Author: ForeverRoutes`,
    `## Version: 1.0.0`,
    `## Dependencies: RXPGuides`,
    ``,
    luaFileName,
    ``,
  ].join("\n");

  addonFolder.file(`${folderName}.toc`, tocContent);
  addonFolder.file(luaFileName, guide.rawLua.trim() + "\n");

  const blob = await zip.generateAsync({ type: "blob" });
  const zipName = `${folderName}.zip`;
  triggerBlobDownload(blob, zipName);
  return zipName;
}
