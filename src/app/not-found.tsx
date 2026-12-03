import Link from "next/link";
import { Compass, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="card-surface flex flex-col items-center justify-center rounded-2xl px-6 py-16 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-500/35 bg-amber-500/12 text-amber-400">
        <Compass className="h-7 w-7" />
      </span>
      <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-widest text-amber-400">
        404 — Uncharted Territory
      </p>
      <h1 className="font-fantasy mt-2 text-3xl font-bold text-slate-100">
        Route Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm text-slate-400">
        The guide or page you are looking for doesn&apos;t exist yet or may have
        moved. Browse all available routes or request this chain from the
        community queue.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="gold-button inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Guides
        </Link>
        <Link
          href="/request"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#0d121d] px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-amber-500/40 hover:text-amber-300"
        >
          Request This Route
        </Link>
      </div>
    </div>
  );
}
