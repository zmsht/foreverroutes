"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock3,
  Hammer,
  ListTodo,
  Send,
  Shield,
  Sparkles,
} from "lucide-react";
import { GUIDE_FACTIONS, type GuideFaction } from "@/types/guide";
import type {
  RouteRequestItem,
  RouteRequestStatus,
} from "@/data/routeRequests";
import { getFactionBadgeClasses } from "@/components/GuideCard";

const LOCAL_STORAGE_KEY = "foreverroutes:submitted-requests";

const STATUS_META: Record<
  RouteRequestStatus,
  {
    label: RouteRequestStatus;
    badgeClasses: string;
    icon: typeof CheckCircle2;
  }
> = {
  Live: {
    label: "Live",
    badgeClasses: "border-emerald-500/35 bg-emerald-500/12 text-emerald-300",
    icon: CheckCircle2,
  },
  "In Progress": {
    label: "In Progress",
    badgeClasses: "border-amber-500/35 bg-amber-500/12 text-amber-300",
    icon: Hammer,
  },
  Queued: {
    label: "Queued",
    badgeClasses: "border-sky-500/35 bg-sky-500/12 text-sky-300",
    icon: Clock3,
  },
};

interface RouteRequestBoardProps {
  initialQueue: RouteRequestItem[];
}

export function RouteRequestBoard({ initialQueue }: RouteRequestBoardProps) {
  const [title, setTitle] = useState("");
  const [faction, setFaction] = useState<GuideFaction>("Both");
  const [levelRange, setLevelRange] = useState("");
  const [notes, setNotes] = useState("");
  const [playerName, setPlayerName] = useState("");

  const [submittedConfirmation, setSubmittedConfirmation] = useState<
    string | null
  >(null);
  const [localSubmissions, setLocalSubmissions] = useState<RouteRequestItem[]>(
    []
  );
  const [statusFilter, setStatusFilter] = useState<
    "All" | RouteRequestStatus
  >("All");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setLocalSubmissions(parsed);
        }
      }
    } catch {
      // Ignore storage access failures
    }
  }, []);

  const combinedQueue = useMemo(() => {
    return [...localSubmissions, ...initialQueue];
  }, [localSubmissions, initialQueue]);

  const statusCounts = useMemo(() => {
    return {
      Live: combinedQueue.filter((item) => item.status === "Live").length,
      "In Progress": combinedQueue.filter(
        (item) => item.status === "In Progress"
      ).length,
      Queued: combinedQueue.filter((item) => item.status === "Queued").length,
    };
  }, [combinedQueue]);

  const visibleQueue = useMemo(() => {
    if (statusFilter === "All") return combinedQueue;
    return combinedQueue.filter((item) => item.status === statusFilter);
  }, [combinedQueue, statusFilter]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanedTitle = title.trim();
    const cleanedLevel = levelRange.trim();

    if (!cleanedTitle || !cleanedLevel) return;

    const newRequest: RouteRequestItem = {
      id: `req-${Date.now()}`,
      title: cleanedTitle,
      faction,
      levelRange: cleanedLevel,
      notes: notes.trim() || undefined,
      requestedBy: playerName.trim() || undefined,
      status: "Queued",
      submittedAt: new Date().toISOString().slice(0, 10),
    };

    const nextLocal = [newRequest, ...localSubmissions];
    setLocalSubmissions(nextLocal);
    try {
      window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(nextLocal));
    } catch {
      // Ignore storage quota errors
    }

    setSubmittedConfirmation(cleanedTitle);
    setTitle("");
    setFaction("Both");
    setLevelRange("");
    setNotes("");
    setPlayerName("");
  };

  return (
    <div className="space-y-8">
      {/* Request Form Card */}
      <section className="card-surface rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-500/35 bg-amber-500/12 text-amber-400">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <h2 className="font-fantasy text-xl font-bold text-slate-100">
              Submit a Route Request
            </h2>
            <p className="text-xs text-slate-400">
              Tell us which custom dungeon, class quest, bag chain, or Pre-BiS
              route you want built next.
            </p>
          </div>
        </div>

        {submittedConfirmation && (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-200"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
            <div>
              <p className="font-semibold text-emerald-100">
                Request received — &ldquo;{submittedConfirmation}&rdquo; is now
                Queued!
              </p>
              <p className="mt-1 text-xs text-emerald-200/85">
                Your suggestion has been added to the Community Request Queue
                below. Feel free to submit another route anytime.
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Dungeon / Quest Chain */}
            <div className="sm:col-span-2">
              <label
                htmlFor="route-title"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                Dungeon / Quest Chain <span className="text-amber-400">*</span>
              </label>
              <input
                id="route-title"
                name="title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Scarlet Monastery Custom Wing, Tier 0.5 Dungeon Set 2 Chain, 16-Slot Bag Quest..."
                className="h-11 w-full rounded-xl border border-slate-700/80 bg-[#0b0f17] px-3.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-500/70 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              />
            </div>

            {/* Faction */}
            <div>
              <label
                htmlFor="route-faction"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                Faction <span className="text-amber-400">*</span>
              </label>
              <select
                id="route-faction"
                name="faction"
                value={faction}
                onChange={(e) => setFaction(e.target.value as GuideFaction)}
                className="h-11 w-full rounded-xl border border-slate-700/80 bg-[#0b0f17] px-3.5 text-sm text-slate-100 focus:border-amber-500/70 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              >
                {GUIDE_FACTIONS.map((opt) => (
                  <option key={opt} value={opt} className="bg-[#0b0f17]">
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {/* Level Range */}
            <div>
              <label
                htmlFor="route-level-range"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                Level Range <span className="text-amber-400">*</span>
              </label>
              <input
                id="route-level-range"
                name="levelRange"
                type="text"
                required
                value={levelRange}
                onChange={(e) => setLevelRange(e.target.value)}
                placeholder="e.g., 20–30, 55–60, Level 60 Pre-BiS"
                className="h-11 w-full rounded-xl border border-slate-700/80 bg-[#0b0f17] px-3.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-500/70 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              />
            </div>

            {/* Notes */}
            <div className="sm:col-span-2">
              <label
                htmlFor="route-notes"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                Notes &amp; Key Objectives
              </label>
              <textarea
                id="route-notes"
                name="notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share starting NPC, prerequisite quests, custom WoW: Forever tweaks, or boss drops to highlight..."
                className="w-full rounded-xl border border-slate-700/80 bg-[#0b0f17] p-3.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-500/70 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              />
            </div>

            {/* Optional Player / Discord Name */}
            <div className="sm:col-span-2">
              <label
                htmlFor="route-player-name"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                Player or Discord Name{" "}
                <span className="font-normal text-slate-500">(Optional)</span>
              </label>
              <input
                id="route-player-name"
                name="playerName"
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="e.g., ThrallEnjoyer or @discordhandle (for shoutouts)"
                className="h-11 w-full rounded-xl border border-slate-700/80 bg-[#0b0f17] px-3.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-500/70 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <p className="text-xs text-slate-400">
              No login required — requests are completely free and open to all
              WoW: Forever players.
            </p>
            <button
              type="submit"
              className="gold-button inline-flex cursor-pointer items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold"
            >
              <Send className="h-4 w-4" />
              Submit Route Request
            </button>
          </div>
        </form>
      </section>

      {/* Community Request Queue */}
      <section
        aria-label="Community Request Queue"
        className="card-surface rounded-2xl p-6 sm:p-8"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-fantasy flex items-center gap-2 text-2xl font-bold text-slate-100">
              <ListTodo className="h-5 w-5 text-amber-400" />
              Community Request Queue
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Track requested routes from queued suggestions to live published
              WoW: Forever guides.
            </p>
          </div>

          {/* Status Filter / Summary Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setStatusFilter("All")}
              className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                statusFilter === "All"
                  ? "border-amber-400/70 bg-amber-500/18 text-amber-300"
                  : "border-slate-700/80 bg-[#0b0f17] text-slate-300 hover:border-slate-600"
              }`}
            >
              All ({combinedQueue.length})
            </button>
            {(["Live", "In Progress", "Queued"] as const).map((status) => {
              const meta = STATUS_META[status];
              const active = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                    active
                      ? meta.badgeClasses
                      : "border-slate-700/80 bg-[#0b0f17] text-slate-300 hover:border-slate-600"
                  }`}
                >
                  {meta.label} ({statusCounts[status]})
                </button>
              );
            })}
          </div>
        </div>

        {/* Queue List or Empty State */}
        <div className="mt-6">
          {visibleQueue.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-700/80 bg-[#0d121d] px-6 py-10 text-center">
              <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
                {(["Live", "In Progress", "Queued"] as const).map((status) => {
                  const meta = STATUS_META[status];
                  const Icon = meta.icon;
                  return (
                    <span
                      key={status}
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${meta.badgeClasses}`}
                    >
                      <Icon className="h-3 w-3" />
                      {meta.label}
                    </span>
                  );
                })}
              </div>
              <p className="text-sm font-medium text-slate-200">
                {combinedQueue.length === 0
                  ? "The community queue is wide open — be the first to request a route above!"
                  : `No requests currently marked as "${statusFilter}".`}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Submitted routes appear immediately with{" "}
                <span className="text-sky-300">Queued</span> status and move to{" "}
                <span className="text-amber-300">In Progress</span> and{" "}
                <span className="text-emerald-300">Live</span> as guides ship.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {visibleQueue.map((item) => {
                const statusInfo = STATUS_META[item.status];
                const StatusIcon = statusInfo.icon;

                return (
                  <li
                    key={item.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-slate-800/90 bg-[#0d121d] p-4 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-semibold text-slate-100 sm:text-base">
                          {item.title}
                        </h3>
                        <span
                          className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-semibold ${getFactionBadgeClasses(
                            item.faction
                          )}`}
                        >
                          <Shield className="h-3 w-3" />
                          {item.faction}
                        </span>
                        <span className="rounded-md border border-slate-700/80 bg-slate-800/70 px-2 py-0.5 font-mono text-[11px] text-amber-300">
                          Lvl {item.levelRange}
                        </span>
                      </div>

                      {item.notes && (
                        <p className="text-xs leading-relaxed text-slate-400">
                          {item.notes}
                        </p>
                      )}

                      <p className="text-[11px] text-slate-500">
                        {item.requestedBy
                          ? `Requested by ${item.requestedBy}`
                          : "Community submission"}{" "}
                        • {item.submittedAt}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${statusInfo.badgeClasses}`}
                      >
                        <StatusIcon className="h-3.5 w-3.5" />
                        {statusInfo.label}
                      </span>

                      {item.status === "Live" && item.guideSlug && (
                        <Link
                          href={`/guides/${item.guideSlug}`}
                          className="rounded-lg border border-amber-500/40 bg-amber-500/12 px-3 py-1 text-xs font-semibold text-amber-300 transition-colors hover:bg-amber-500/20"
                        >
                          Open Guide →
                        </Link>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
