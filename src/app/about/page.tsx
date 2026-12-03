import type { Metadata } from "next";
import Link from "next/link";
import { Compass, HeartHandshake, PackageCheck, ShieldAlert } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "About ForeverRoutes",
  description:
    "Learn about ForeverRoutes — an independent community hub providing free custom quest and dungeon routes for World of Warcraft: Forever.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/about`,
  },
};

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <section className="card-surface relative overflow-hidden rounded-2xl p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/60 to-transparent"
        />
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-amber-400">
          About the Project
        </p>
        <h1 className="font-fantasy mt-2 text-3xl font-bold text-slate-50 sm:text-4xl">
          About ForeverRoutes
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          ForeverRoutes is a free, community-focused resource built for{" "}
          <strong className="text-slate-100">World of Warcraft: Forever</strong>{" "}
          players who want smooth, step-by-step route guidance for custom
          dungeons, class quests, bag unlocks, and Pre-BiS &amp; Tier 0.5 chains
          without paywalls or mandatory accounts.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="card-surface rounded-2xl p-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/35 bg-amber-500/12 text-amber-400">
            <PackageCheck className="h-5 w-5" />
          </span>
          <h2 className="font-fantasy mt-4 text-lg font-bold text-slate-100">
            Plug-and-Play Addon Bundles
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Every downloadable <code className="font-mono text-amber-300">.zip</code>{" "}
            is packaged on the fly for WoW: Forever (Interface{" "}
            <code className="font-mono text-slate-300">
              {SITE_CONFIG.wowInterfaceVersion}
            </code>
            ) so you can drop it into your AddOns folder in seconds.
          </p>
        </div>

        <div className="card-surface rounded-2xl p-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/35 bg-amber-500/12 text-amber-400">
            <Compass className="h-5 w-5" />
          </span>
          <h2 className="font-fantasy mt-4 text-lg font-bold text-slate-100">
            Browser &amp; Waypoint Parity
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Prefer following along on a second monitor? Every route page pairs
            1-click Copy Route &amp; TomTom{" "}
            <code className="font-mono text-amber-300">/way</code> waypoints
            with interactive browser checklists.
          </p>
        </div>

        <div className="card-surface rounded-2xl p-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/35 bg-amber-500/12 text-amber-400">
            <HeartHandshake className="h-5 w-5" />
          </span>
          <h2 className="font-fantasy mt-4 text-lg font-bold text-slate-100">
            Community Prioritized
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Players decide what gets mapped next. Submit any dungeon, quest
            chain, or class line on the{" "}
            <Link href="/request" className="text-amber-400 hover:underline">
              Request a Route
            </Link>{" "}
            page and track its progress in the queue.
          </p>
        </div>
      </div>

      <section className="card-surface rounded-2xl p-6 sm:p-7">
        <h2 className="font-fantasy flex items-center gap-2 text-xl font-bold text-slate-100">
          <ShieldAlert className="h-5 w-5 text-amber-400" />
          Independence &amp; Trademark Disclaimer
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          ForeverRoutes is an independent fan and community project. It is not
          affiliated with, endorsed by, or sponsored by Blizzard Entertainment,
          Inc. or any third-party addon authors. World of Warcraft and Blizzard
          Entertainment are trademarks or registered trademarks of Blizzard
          Entertainment, Inc. All original route walkthroughs and custom scripts
          published on ForeverRoutes are offered free of charge to the
          community.
        </p>
        <div className="mt-5 flex flex-wrap gap-4 text-sm">
          <Link href="/privacy" className="text-amber-400 hover:underline">
            Read our Privacy Policy →
          </Link>
          <Link href="/terms" className="text-amber-400 hover:underline">
            Read our Terms of Service →
          </Link>
        </div>
      </section>
    </div>
  );
}
