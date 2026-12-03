"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Compass,
  Filter,
  Search,
  ScrollText,
  Sparkles,
  X,
} from "lucide-react";
import {
  GUIDE_CATEGORIES,
  GUIDE_FACTIONS,
  type GeneratedGuide,
  type GuideCategory,
  type GuideFaction,
} from "@/types/guide";
import { SITE_CONFIG } from "@/lib/site";
import { GuideCard } from "@/components/GuideCard";

interface GuidesExplorerProps {
  guides: GeneratedGuide[];
}

export function GuidesExplorer({ guides }: GuidesExplorerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | GuideCategory
  >("All");
  const [selectedFaction, setSelectedFaction] = useState<"All" | GuideFaction>(
    "All"
  );

  const filteredGuides = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return guides.filter((guide) => {
      if (selectedCategory !== "All" && guide.category !== selectedCategory) {
        return false;
      }
      if (selectedFaction !== "All" && guide.faction !== selectedFaction) {
        return false;
      }
      if (!query) return true;

      const haystack = [
        guide.title,
        guide.description,
        guide.category,
        guide.faction,
        guide.levelRange,
        ...guide.zones,
        ...(guide.classes ?? []),
        guide.quickFacts.startingNpc,
        guide.quickFacts.location,
        ...guide.quickFacts.keyRewards,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [guides, searchQuery, selectedCategory, selectedFaction]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedCategory !== "All" ||
    selectedFaction !== "All";

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedFaction("All");
  };

  return (
    <div className="space-y-8">
      {/* Search & Filter Bar */}
      <section
        aria-label="Search and filter guides"
        className="card-surface rounded-2xl p-5 sm:p-6"
      >
        {/* Full-Width Search Input */}
        <div className="relative w-full">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search guides, zones, or classes..."
            aria-label="Search guides, zones, or classes"
            className="h-11 w-full rounded-xl border border-slate-700/80 bg-[#0b0f17] pr-10 pl-10 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-amber-500/70 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Category & Faction Filter Pills */}
        <div className="mt-5 flex flex-col gap-4 border-t border-slate-800/80 pt-5">
          {/* Categories */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <Filter className="h-3.5 w-3.5 text-amber-400" />
              Category:
            </span>
            {(["All", ...GUIDE_CATEGORIES] as const).map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? "border-amber-400/70 bg-amber-500/18 text-amber-300 shadow-[0_0_14px_-4px_rgba(245,158,11,0.5)]"
                      : "border-slate-700/80 bg-[#0d121d] text-slate-300 hover:border-slate-600 hover:text-slate-100"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Factions */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Faction:
              </span>
              {(["All", ...GUIDE_FACTIONS] as const).map((faction) => {
                const active = selectedFaction === faction;
                return (
                  <button
                    key={faction}
                    type="button"
                    onClick={() => setSelectedFaction(faction)}
                    className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                      active
                        ? faction === "Alliance"
                          ? "border-sky-400/70 bg-sky-500/18 text-sky-300"
                          : faction === "Horde"
                            ? "border-rose-400/70 bg-rose-500/18 text-rose-300"
                            : "border-amber-400/70 bg-amber-500/18 text-amber-300"
                        : "border-slate-700/80 bg-[#0d121d] text-slate-300 hover:border-slate-600 hover:text-slate-100"
                    }`}
                  >
                    {faction}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-400">
              <span>
                Showing{" "}
                <strong className="font-semibold text-slate-200">
                  {filteredGuides.length}
                </strong>{" "}
                {filteredGuides.length === 1 ? "route" : "routes"}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="cursor-pointer font-medium text-amber-400 hover:underline"
                >
                  Reset filters
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Guide Grid / Empty States */}
      <section aria-label="Published guides">
        {guides.length === 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            <div className="card-surface relative col-span-full overflow-hidden rounded-2xl border border-amber-500/25 px-6 py-14 text-center sm:px-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/60 to-transparent"
              />
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-500/35 bg-amber-500/12 text-amber-400">
                <ScrollText className="h-7 w-7" />
              </div>
              <h2 className="font-fantasy mt-5 text-2xl font-bold text-slate-100 sm:text-3xl">
                No guides published yet — first batch dropping soon!
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
                We are testing and packaging our inaugural WoW: Forever quest
                and dungeon routes (Interface{" "}
                <span className="font-mono text-slate-300">
                  {SITE_CONFIG.wowInterfaceVersion}
                </span>
                ) complete with downloadable addon bundles, TomTom waypoints,
                and interactive browser checklists. Want to decide what ships
                first?
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/request"
                  className="gold-button inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold"
                >
                  <Sparkles className="h-4 w-4" />
                  Request the First Route
                </Link>
                <Link
                  href="/how-to-install"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-[#0d121d] px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-amber-500/40 hover:text-amber-300"
                >
                  <BookOpen className="h-4 w-4 text-amber-400" />
                  How to Use &amp; Import
                </Link>
              </div>
            </div>
          </div>
        ) : filteredGuides.length === 0 ? (
          <div className="card-surface rounded-2xl px-6 py-12 text-center">
            <Compass className="mx-auto h-10 w-10 text-slate-500" />
            <h2 className="font-fantasy mt-4 text-xl font-bold text-slate-100">
              No matching routes found
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Try adjusting your search keywords, category, or faction filter.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="gold-button mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredGuides.map((guide) => (
              <GuideCard key={guide.slug} guide={guide} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
