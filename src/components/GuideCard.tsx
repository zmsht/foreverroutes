import Link from "next/link";
import { ArrowRight, Clock, ListChecks, MapPin, Shield } from "lucide-react";
import type { GeneratedGuide, GuideFaction } from "@/types/guide";

export function getFactionBadgeClasses(faction: GuideFaction): string {
  switch (faction) {
    case "Alliance":
      return "border-sky-500/35 bg-sky-500/12 text-sky-300";
    case "Horde":
      return "border-rose-500/35 bg-rose-500/12 text-rose-300";
    case "Both":
      return "border-amber-500/35 bg-amber-500/12 text-amber-300";
  }
}

export function GuideCard({ guide }: { guide: GeneratedGuide }) {
  return (
    <Link
      href={`/guides/${guide.slug}`}
      className="card-surface card-surface-hover group flex h-full flex-col rounded-xl p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-semibold ${getFactionBadgeClasses(
            guide.faction
          )}`}
        >
          <Shield className="h-3 w-3" />
          {guide.faction}
        </span>
        <span className="rounded-md border border-slate-700/80 bg-slate-800/70 px-2 py-0.5 text-[11px] font-medium text-slate-300">
          {guide.category}
        </span>
        <span className="ml-auto font-mono text-xs font-semibold text-amber-400">
          Lvl {guide.levelRange}
        </span>
      </div>

      <h3 className="font-fantasy mt-3.5 text-lg font-bold text-slate-100 transition-colors group-hover:text-amber-300">
        {guide.title}
      </h3>

      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-400">
        {guide.description}
      </p>

      {guide.zones.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-400/80" />
          <span className="truncate">{guide.zones.slice(0, 2).join(" • ")}</span>
        </div>
      )}

      <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3.5 text-xs text-slate-400">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <ListChecks className="h-3.5 w-3.5 text-slate-500" />
            {guide.steps.length} steps
          </span>
          {guide.estimatedTime && (
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-slate-500" />
              {guide.estimatedTime}
            </span>
          )}
        </div>
        <span className="inline-flex items-center gap-1 font-semibold text-amber-400 transition-transform group-hover:translate-x-0.5">
          View Route
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}
