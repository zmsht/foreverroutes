"use client";

import { useState } from "react";
import { Check, Copy, FolderOpen } from "lucide-react";

export function CopyPathBox({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-500/30 bg-[#090d14] px-4 py-3">
      <div className="flex min-w-0 items-center gap-2.5">
        <FolderOpen className="h-4 w-4 shrink-0 text-amber-400" />
        <code className="truncate font-mono text-xs text-amber-200 sm:text-sm">
          {value}
        </code>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/90 px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-amber-500/40 hover:text-amber-300"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-400" />
            Copied!
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            Copy Path
          </>
        )}
      </button>
    </div>
  );
}
