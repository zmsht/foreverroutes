"use client";

import { useState } from "react";
import { Check, Download, MapPin } from "lucide-react";
import type { GeneratedGuide } from "@/types/guide";
import { InstallModal } from "@/components/InstallModal";

interface GuideActionsProps {
  guide: GeneratedGuide;
}

export function GuideActions({ guide }: GuideActionsProps) {
  const [copiedWaypoints, setCopiedWaypoints] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const handleCopyWaypoints = async () => {
    if (guide.waypointCount === 0 || !guide.tomtomWaypoints) return;
    try {
      await navigator.clipboard.writeText(guide.tomtomWaypoints);
      setCopiedWaypoints(true);
      window.setTimeout(() => setCopiedWaypoints(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={guide.addonDownloadUrl}
        download={guide.addonFileName}
        onClick={() => setModalOpen(true)}
        className="gold-button inline-flex cursor-pointer items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold"
      >
        <Download className="h-4 w-4" strokeWidth={2.4} />
        Download Addon (.zip)
      </a>

      <button
        type="button"
        onClick={handleCopyWaypoints}
        disabled={guide.waypointCount === 0}
        title={
          guide.waypointCount === 0
            ? "No step coordinates listed for this guide yet"
            : `Copy ${guide.waypointCount} TomTom /way commands`
        }
        className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-700/90 bg-[#0e1422] px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-amber-500/45 hover:text-amber-300 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {copiedWaypoints ? (
          <>
            <Check className="h-4 w-4 text-emerald-400" />
            Copied {guide.waypointCount} Waypoints!
          </>
        ) : (
          <>
            <MapPin className="h-4 w-4 text-amber-400" />
            Copy TomTom Waypoints
            {guide.waypointCount > 0 && (
              <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[11px] text-amber-300">
                {guide.waypointCount}
              </span>
            )}
          </>
        )}
      </button>

      <InstallModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        fileName={guide.addonFileName}
      />
    </div>
  );
}
