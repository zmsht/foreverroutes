import { Sparkles } from "lucide-react";
import { SHOW_MONETIZATION } from "@/lib/site";

/**
 * Fixed-height 728x90 top leaderboard slot with zero Cumulative Layout Shift (CLS).
 * Hidden while SHOW_MONETIZATION is false; flip the flag in src/lib/site.ts to enable.
 */
export function TopBannerAdSlot() {
  if (!SHOW_MONETIZATION) return null;

  return (
    <div className="mx-auto w-full max-w-[1380px] px-4 pt-5 sm:px-6 lg:px-8">
      <div className="flex h-[90px] w-full items-center justify-center">
        <aside
          aria-label="Advertising space"
          className="flex h-[90px] w-full max-w-[728px] shrink-0 items-center justify-center rounded-lg border border-dashed border-slate-700/75 bg-[#101623]/90 px-4 text-center"
        >
          <span className="font-mono text-xs font-medium tracking-[0.16em] text-slate-500 uppercase">
            728x90 — ADVERTISING SPACE
          </span>
        </aside>
      </div>
    </div>
  );
}

/**
 * Sticky right sidebar with two fixed monetization/partner slots:
 * 1. Fixed 300x250 ad placeholder (zero CLS)
 * 2. Reserved affiliate partner card with subtle gold border
 * Hidden while SHOW_MONETIZATION is false; flip the flag in src/lib/site.ts to enable.
 */
export function RightSidebar() {
  if (!SHOW_MONETIZATION) return null;

  return (
    <aside
      aria-label="Sidebar sponsored and partner slots"
      className="flex w-full flex-col items-center gap-6 lg:sticky lg:top-24 lg:w-[300px] lg:items-stretch"
    >
      {/* Slot 1: Fixed 300x250 Sponsored Ad */}
      <div
        aria-label="Sponsored advertisement"
        className="flex h-[250px] w-[300px] shrink-0 flex-col items-center justify-center rounded-xl border border-dashed border-slate-700/75 bg-[#101623]/90 p-4 text-center"
      >
        <span className="font-mono text-xs font-medium tracking-[0.14em] text-slate-500 uppercase">
          300x250 — SPONSORED AD
        </span>
      </div>

      {/* Slot 2: Reserved Affiliate Partner Card */}
      <div
        aria-label="Partner slot reserved for later"
        className="relative flex min-h-[220px] w-[300px] shrink-0 flex-col items-center justify-center overflow-hidden rounded-xl border border-amber-500/35 bg-[#131926] p-6 text-center shadow-[inset_0_1px_0_rgba(245,158,11,0.18),0_12px_30px_-16px_rgba(0,0,0,0.75)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/60 to-transparent"
        />
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400">
          <Sparkles className="h-5 w-5" />
        </div>
        <p className="font-fantasy text-sm font-semibold tracking-wide text-amber-300/95">
          Partner Slot — Reserved for Later
        </p>
        <p className="mt-2 text-xs leading-relaxed text-slate-400">
          Dedicated space reserved for an official partner placement.
        </p>
      </div>
    </aside>
  );
}
