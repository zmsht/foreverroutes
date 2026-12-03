"use client";

import { useEffect, useState } from "react";
import {
  Check,
  Lightbulb,
  MapPin,
  RotateCcw,
  UserRound,
} from "lucide-react";
import type { GuideStep } from "@/data/guides";

interface GuideWalkthroughProps {
  slug: string;
  steps: GuideStep[];
}

export function GuideWalkthrough({ slug, steps }: GuideWalkthroughProps) {
  const storageKey = `foreverroutes:progress:${slug}`;
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCompletedIds(parsed.filter((item) => typeof item === "string"));
        }
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, [storageKey]);

  const persistProgress = (nextIds: string[]) => {
    setCompletedIds(nextIds);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(nextIds));
    } catch {
      // Ignore storage quota errors
    }
  };

  const toggleStep = (stepId: string) => {
    const exists = completedIds.includes(stepId);
    const next = exists
      ? completedIds.filter((id) => id !== stepId)
      : [...completedIds, stepId];
    persistProgress(next);
  };

  const resetProgress = () => {
    persistProgress([]);
  };

  const completedCount = steps.filter((s) => completedIds.includes(s.id)).length;
  const progressPercent =
    steps.length > 0 ? Math.round((completedCount / steps.length) * 100) : 0;

  return (
    <section aria-label="Step-by-step walkthrough" className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-fantasy text-2xl font-bold text-slate-100">
            Step-by-Step Walkthrough
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Check off steps as you go — your progress saves automatically in
            this browser.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-semibold text-amber-300">
            {hydrated ? completedCount : 0} / {steps.length} done ({hydrated ? progressPercent : 0}%)
          </span>
          {hydrated && completedCount > 0 && (
            <button
              type="button"
              onClick={resetProgress}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-700/80 bg-[#0d121d] px-2.5 py-1 text-xs font-medium text-slate-300 transition-colors hover:border-amber-500/40 hover:text-amber-300"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800/90">
        <div
          className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-300 transition-all duration-300"
          style={{ width: `${hydrated ? progressPercent : 0}%` }}
        />
      </div>

      {/* Interactive Step Cards */}
      <ol className="space-y-3">
        {steps.map((step, index) => {
          const isChecked = hydrated && completedIds.includes(step.id);

          return (
            <li
              key={step.id}
              className={`rounded-xl border p-4 transition-colors sm:p-5 ${
                isChecked
                  ? "border-emerald-500/30 bg-emerald-950/15"
                  : "border-slate-800/90 bg-[#131926] hover:border-slate-700"
              }`}
            >
              <div className="flex items-start gap-3.5">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={isChecked}
                  aria-label={`Mark step ${index + 1} (${step.title}) as ${
                    isChecked ? "incomplete" : "complete"
                  }`}
                  onClick={() => toggleStep(step.id)}
                  className={`mt-0.5 flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md border transition-colors ${
                    isChecked
                      ? "border-emerald-400 bg-emerald-500 text-[#0b0f17]"
                      : "border-slate-600 bg-[#0b0f17] text-transparent hover:border-amber-400"
                  }`}
                >
                  <Check className="h-4 w-4" strokeWidth={3} />
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-amber-400">
                      STEP {index + 1}
                    </span>
                    <h3
                      className={`text-base font-semibold ${
                        isChecked
                          ? "text-slate-400 line-through"
                          : "text-slate-100"
                      }`}
                    >
                      {step.title}
                    </h3>
                  </div>

                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isChecked ? "text-slate-500" : "text-slate-300"
                    }`}
                  >
                    {step.description}
                  </p>

                  {(step.location || step.coordinates || step.npc) && (
                    <div className="mt-3 flex flex-wrap gap-2 text-xs">
                      {step.location && (
                        <span className="inline-flex items-center gap-1 rounded-md border border-slate-700/80 bg-[#0b0f17] px-2.5 py-1 text-slate-300">
                          <MapPin className="h-3.5 w-3.5 text-amber-400" />
                          {step.location}
                          {step.coordinates && (
                            <span className="font-mono text-amber-300">
                              ({step.coordinates})
                            </span>
                          )}
                        </span>
                      )}
                      {step.npc && (
                        <span className="inline-flex items-center gap-1 rounded-md border border-slate-700/80 bg-[#0b0f17] px-2.5 py-1 text-slate-300">
                          <UserRound className="h-3.5 w-3.5 text-amber-400" />
                          {step.npc}
                        </span>
                      )}
                    </div>
                  )}

                  {step.tip && (
                    <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-500/25 bg-amber-500/8 px-3 py-2 text-xs leading-relaxed text-amber-200/90">
                      <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                      <span>{step.tip}</span>
                    </div>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
