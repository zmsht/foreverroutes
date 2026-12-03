import type { Metadata } from "next";
import { CheckCircle2, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { generatedGuides } from "@/data/generatedGuides";
import { GuidesExplorer } from "@/components/GuidesExplorer";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: SITE_CONFIG.url,
  },
};

export default function HomePage() {
  return (
    <div className="space-y-8">
      {/* Centered Hero Section */}
      <section className="card-surface relative overflow-hidden rounded-2xl px-6 py-10 text-center sm:px-10 sm:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/60 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl"
        />

        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/35 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-amber-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>WoW: Forever • Interface {SITE_CONFIG.wowInterfaceVersion}</span>
          </div>

          <h1 className="font-fantasy mx-auto mt-5 max-w-3xl text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
            Free Custom Quest &amp; Dungeon Routes for{" "}
            <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 bg-clip-text text-transparent">
              WoW: Forever
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Download plug-and-play{" "}
            <code className="rounded bg-slate-800/90 px-1.5 py-0.5 font-mono text-xs text-amber-300">
              .zip
            </code>{" "}
            addon routes compatible with the free RestedXP addon, or use our
            1-click Copy Route / Waypoints &amp; interactive step-by-step
            checklists right in your browser.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              100% Free — No Account Required
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-amber-400" />
              Plug-and-Play <code className="font-mono text-slate-300">.zip</code> Addon Bundles
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-amber-400" />
              1-Click TomTom Waypoints &amp; Browser Checklists
            </span>
          </div>
        </div>
      </section>

      {/* Search, Filters & Guide Grid */}
      <GuidesExplorer guides={generatedGuides} />
    </div>
  );
}
