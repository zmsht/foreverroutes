"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Copy, FolderOpen, PackageCheck, Terminal, X } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

interface InstallModalProps {
  open: boolean;
  onClose: () => void;
  fileName?: string;
}

export function InstallModal({ open, onClose, fileName }: InstallModalProps) {
  const [copiedPath, setCopiedPath] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopyPath = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.addonInstallPath);
      setCopiedPath(true);
      setTimeout(() => setCopiedPath(false), 2000);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="card-surface relative w-full max-w-lg rounded-2xl border border-amber-500/35 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close installation instructions"
          className="absolute top-4 right-4 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-500/40 bg-amber-500/15 text-amber-400">
            <PackageCheck className="h-5 w-5" />
          </span>
          <div>
            <h2
              id="install-modal-title"
              className="font-fantasy text-xl font-bold text-slate-100"
            >
              Download Started — 3-Step Install
            </h2>
            {fileName && (
              <p className="mt-0.5 font-mono text-xs text-amber-300/90">
                {fileName}
              </p>
            )}
          </div>
        </div>

        <ol className="mt-6 space-y-4">
          <li className="flex gap-3.5 rounded-xl border border-slate-800 bg-[#0e1420] p-3.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-500/15 font-mono text-xs font-bold text-amber-400">
              1
            </span>
            <div className="text-sm">
              <p className="font-semibold text-slate-100">
                Make sure the free base guide engine addon is installed
              </p>
              <p className="mt-1 text-slate-400">
                No paid subscription is needed — ForeverRoutes bundles hook
                directly into the free base guide engine.
              </p>
            </div>
          </li>

          <li className="flex gap-3.5 rounded-xl border border-slate-800 bg-[#0e1420] p-3.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-500/15 font-mono text-xs font-bold text-amber-400">
              2
            </span>
            <div className="min-w-0 flex-1 text-sm">
              <p className="flex items-center gap-1.5 font-semibold text-slate-100">
                <FolderOpen className="h-4 w-4 text-amber-400" />
                Extract the folder into your AddOns directory
              </p>
              <div className="mt-2 flex items-center justify-between gap-2 rounded-lg border border-slate-700/80 bg-[#090d14] px-2.5 py-2">
                <code className="truncate font-mono text-xs text-slate-200">
                  {SITE_CONFIG.addonInstallPath}
                </code>
                <button
                  type="button"
                  onClick={handleCopyPath}
                  className="inline-flex shrink-0 items-center gap-1 rounded bg-slate-800 px-2 py-1 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700"
                >
                  {copiedPath ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>
          </li>

          <li className="flex gap-3.5 rounded-xl border border-slate-800 bg-[#0e1420] p-3.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-500/15 font-mono text-xs font-bold text-amber-400">
              3
            </span>
            <div className="text-sm">
              <p className="flex items-center gap-1.5 font-semibold text-slate-100">
                <Terminal className="h-4 w-4 text-amber-400" />
                Reload and select your route in-game
              </p>
              <p className="mt-1 text-slate-400">
                Restart WoW: Forever (or type{" "}
                <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-amber-300">
                  /reload
                </code>
                ), open your in-game guide window, and select your ForeverRoutes
                route from the list.
              </p>
            </div>
          </li>
        </ol>

        <div className="mt-6 flex items-center justify-between gap-3">
          <Link
            href="/how-to-install"
            onClick={onClose}
            className="text-sm font-medium text-amber-400 underline-offset-4 hover:underline"
          >
            View full install guide →
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="gold-button rounded-lg px-4 py-2 text-sm font-semibold"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
