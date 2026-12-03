import type { Metadata } from "next";
import { communityRequestQueue } from "@/data/routeRequests";
import { SITE_CONFIG } from "@/lib/site";
import { RouteRequestBoard } from "@/components/RouteRequestBoard";

export const metadata: Metadata = {
  title: "Request a Route",
  description:
    "Request a custom World of Warcraft: Forever guide for custom dungeons, class quests, bag chains, or Pre-BiS & Tier 0.5.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/request`,
  },
};

export default function RequestRoutePage() {
  return (
    <div className="space-y-8">
      <section className="card-surface relative overflow-hidden rounded-2xl p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/60 to-transparent"
        />
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-amber-400">
          Community Driven
        </p>
        <h1 className="font-fantasy mt-2 text-3xl font-bold text-slate-50 sm:text-4xl">
          Request a Route
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Missing a custom WoW: Forever dungeon attunement, class quest chain,
          bag quest, or Tier 0.5 route? Drop it below and help shape the next
          ForeverRoutes release.
        </p>
      </section>

      <RouteRequestBoard initialQueue={communityRequestQueue} />
    </div>
  );
}
