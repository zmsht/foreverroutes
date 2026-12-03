"use client";

import { useMemo, useState } from "react";
import { Check, Download, MapPin } from "lucide-react";
import type { Guide } from "@/data/guides";
import { downloadSingleGuideZip } from "@/lib/rxpPackager";
import { InstallModal } from "@/components/InstallModal";

interface GuideActionsProps {
  guide: Guide;
}

function stripRxpMarkup(text: string): string {
  return text
    .replace(/\|cRXP_[A-Z]+_/g, "")
    .replace(/\|c[0-9a-fA-F]{8}/g, "")
    .replace(/\|r/g, "")
    .replace(/\|T[^|]+\|t/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function extractStepLabel(stepLines: string[]): string {
  // Prefer concise directive labels (.fly, .zone, .accept, .turnin, .complete, +checkbox)
  const directivePatterns = [
    /^\.(?:fly|zone)\s+.*?>>\s*(.+)$/,
    /^\.(?:turnin|accept|complete)\s+.*?>>\s*(.+)$/,
    /^\+(.+)$/,
    /^\.goto\s+.*?>>\s*(.+)$/,
  ];

  for (const pattern of directivePatterns) {
    for (const rawLine of stepLines) {
      const match = rawLine.match(pattern);
      if (match?.[1]) {
        return stripRxpMarkup(match[1]);
      }
    }
  }

  for (const rawLine of stepLines) {
    if (rawLine.startsWith(">>")) {
      const cleaned = stripRxpMarkup(rawLine.slice(2));
      if (cleaned) {
        return cleaned.length > 80 ? `${cleaned.slice(0, 77).trimEnd()}...` : cleaned;
      }
    }
  }

  return "Route Waypoint";
}

function formatTomTomWaypointsFromLua(rawLua: string): string[] {
  const lines: string[] = [];
  const stepBlocks = rawLua.split(/\r?\nstep\s*\r?\n/).slice(1);

  for (const block of stepBlocks) {
    const stepLines = block
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line.length > 0 && !line.startsWith("--"));

    let factionPrefix = "";
    for (const line of stepLines) {
      if (line === "<< Alliance") factionPrefix = "(Alliance) ";
      else if (line === "<< Horde") factionPrefix = "(Horde) ";
    }

    const label = `${factionPrefix}${extractStepLabel(stepLines)}`;
    const seenInStep = new Set<string>();

    for (const line of stepLines) {
      const gotoMatch = line.match(
        /^\.goto\s+([^,]+?)\s*,\s*([0-9]+(?:\.[0-9]+)?)\s*,\s*([0-9]+(?:\.[0-9]+)?)/
      );
      if (!gotoMatch) continue;

      const zone = gotoMatch[1].trim();
      const x = gotoMatch[2];
      const y = gotoMatch[3];
      const coordKey = `${zone}|${x}|${y}`;

      // Skip loop-closing duplicate coordinates inside the same step
      if (seenInStep.has(coordKey)) continue;
      seenInStep.add(coordKey);

      lines.push(`/way ${zone} ${x} ${y} ${label}`);
    }
  }

  return lines;
}

function formatTomTomWaypoints(guide: Guide): { lines: string[]; text: string } {
  const luaLines = formatTomTomWaypointsFromLua(guide.rawLua);

  if (luaLines.length > 0) {
    return {
      lines: luaLines,
      text: luaLines.join("\n"),
    };
  }

  // Fallback to step coordinates if rawLua has no .goto entries
  const fallbackLines: string[] = [];
  for (const step of guide.steps) {
    if (!step.coordinates) continue;
    const cleanedCoords = step.coordinates
      .replace(/[,/]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    if (!cleanedCoords) continue;

    const zonePrefix = step.location ? `${step.location} ` : "";
    fallbackLines.push(`/way ${zonePrefix}${cleanedCoords} ${step.title}`);
  }

  return {
    lines: fallbackLines,
    text: fallbackLines.join("\n"),
  };
}

export function GuideActions({ guide }: GuideActionsProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [copiedWaypoints, setCopiedWaypoints] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [downloadedFileName, setDownloadedFileName] = useState<string>("");

  const waypoints = useMemo(() => formatTomTomWaypoints(guide), [guide]);

  const handleDownloadAddon = async () => {
    try {
      setIsDownloading(true);
      const zipName = await downloadSingleGuideZip(guide);
      setDownloadedFileName(zipName);
      setModalOpen(true);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleCopyWaypoints = async () => {
    if (waypoints.lines.length === 0) return;
    try {
      await navigator.clipboard.writeText(waypoints.text);
      setCopiedWaypoints(true);
      window.setTimeout(() => setCopiedWaypoints(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={handleDownloadAddon}
        disabled={isDownloading}
        className="gold-button inline-flex cursor-pointer items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold disabled:cursor-wait disabled:opacity-75"
      >
        <Download className="h-4 w-4" strokeWidth={2.4} />
        {isDownloading ? "Building Addon .zip..." : "Download Addon (.zip)"}
      </button>

      <button
        type="button"
        onClick={handleCopyWaypoints}
        disabled={waypoints.lines.length === 0}
        title={
          waypoints.lines.length === 0
            ? "No step coordinates listed for this guide yet"
            : `Copy ${waypoints.lines.length} full-pathing TomTom /way commands`
        }
        className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-700/90 bg-[#0e1422] px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-amber-500/45 hover:text-amber-300 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {copiedWaypoints ? (
          <>
            <Check className="h-4 w-4 text-emerald-400" />
            Copied {waypoints.lines.length} Waypoints!
          </>
        ) : (
          <>
            <MapPin className="h-4 w-4 text-amber-400" />
            Copy TomTom Waypoints
            {waypoints.lines.length > 0 && (
              <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[11px] text-amber-300">
                {waypoints.lines.length}
              </span>
            )}
          </>
        )}
      </button>

      <InstallModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        fileName={downloadedFileName}
      />
    </div>
  );
}
