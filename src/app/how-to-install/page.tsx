import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Download,
  FolderTree,
  HelpCircle,
  MapPin,
  Terminal,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";
import { CopyPathBox } from "@/components/CopyPathBox";

export const metadata: Metadata = {
  title: "How to Install the Guides",
  description:
    "How to install ForeverRoutes custom World of Warcraft: Forever guides using either Download Addon (.zip) or Copy TomTom Waypoints (/way).",
  alternates: {
    canonical: `${SITE_CONFIG.url}/how-to-install`,
  },
};

export default function HowToInstallPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="card-surface relative overflow-hidden rounded-2xl p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/60 to-transparent"
        />
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-amber-400">
          Setup Guide • Two Easy Methods
        </p>
        <h1 className="font-fantasy mt-2 text-3xl font-bold text-slate-50 sm:text-4xl">
          How to Install the Guides
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Every guide on ForeverRoutes is a{" "}
          <strong className="font-semibold text-amber-300">
            100% original route
          </strong>{" "}
          built for World of Warcraft: Forever that you can load in-game in two
          ways — either as a plug-and-play addon{" "}
          <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-amber-300">
            .zip
          </code>{" "}
          or via 1-click TomTom{" "}
          <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-amber-300">
            /way
          </code>{" "}
          waypoints alongside our interactive browser checklists.
        </p>
      </section>

      {/* Two Methods */}
      <div className="space-y-6">
        {/* Method 1: Download Addon (.zip) */}
        <section
          aria-labelledby="method-1-heading"
          className="card-surface rounded-2xl p-6 sm:p-7"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-500/40 bg-amber-500/15 text-amber-400">
              <Download className="h-5 w-5" />
            </div>

            <div className="min-w-0 flex-1 space-y-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-400">
                  Method 1
                </p>
                <h2
                  id="method-1-heading"
                  className="font-fantasy mt-1 text-xl font-bold text-slate-100 sm:text-2xl"
                >
                  Download Addon (<code className="font-mono text-amber-300">.zip</code>)
                </h2>
              </div>

              <p className="text-sm leading-relaxed text-slate-300">
                Click{" "}
                <strong className="font-semibold text-slate-100">
                  Download Addon (.zip)
                </strong>{" "}
                on any guide page and extract the folder directly into your WoW:
                Forever AddOns directory alongside the free base{" "}
                <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-amber-300">
                  RXPGuides
                </code>{" "}
                addon (no paid subscription required). Then launch or restart
                WoW and pick the route in-game.
              </p>

              <CopyPathBox value={SITE_CONFIG.addonInstallPath} />

              {/* Visual Folder Tree */}
              <div className="rounded-xl border border-slate-800 bg-[#090d14] p-4">
                <p className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <FolderTree className="h-4 w-4 text-amber-400" />
                  Correct AddOns Folder Structure
                </p>
                <pre className="overflow-x-auto font-mono text-xs leading-6 text-slate-300">
{`World of Warcraft/
└── _forever_/
    └── Interface/
        └── AddOns/
            ├── RXPGuides/                         <-- Free base addon
            └── ForeverRoutes_<Slug>/              <-- Extracted guide folder
                ├── ForeverRoutes_<Slug>.toc       (Interface: ${SITE_CONFIG.wowInterfaceVersion})
                └── ForeverRoutes_<Slug>.lua`}
                </pre>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-start gap-2.5 rounded-xl border border-slate-800 bg-[#0d121d] p-3.5 text-xs leading-relaxed text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    <strong className="text-slate-100">Restart once after extracting:</strong>{" "}
                    Launch or restart WoW: Forever so the client detects the new
                    addon folder, make sure it&apos;s checked in AddOns, and
                    select the route in-game.
                  </span>
                </div>

                <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/25 bg-amber-500/8 p-3.5 text-xs leading-relaxed text-amber-200/90">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>
                    <strong>Avoid double-nested folders:</strong> Ensure the{" "}
                    <code className="font-mono">.toc</code> file sits directly
                    inside the extracted folder in{" "}
                    <code className="font-mono">Interface\AddOns\</code> — not
                    nested inside a second folder of the same name.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Method 2: Copy TomTom Waypoints (/way) */}
        <section
          aria-labelledby="method-2-heading"
          className="card-surface rounded-2xl p-6 sm:p-7"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-500/40 bg-amber-500/15 text-amber-400">
              <MapPin className="h-5 w-5" />
            </div>

            <div className="min-w-0 flex-1 space-y-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-400">
                  Method 2
                </p>
                <h2
                  id="method-2-heading"
                  className="font-fantasy mt-1 text-xl font-bold text-slate-100 sm:text-2xl"
                >
                  Copy TomTom Waypoints (
                  <code className="font-mono text-amber-300">/way</code>)
                </h2>
              </div>

              <p className="text-sm leading-relaxed text-slate-300">
                Prefer keeping things lightweight? Click{" "}
                <strong className="font-semibold text-slate-100">
                  Copy TomTom Waypoints
                </strong>{" "}
                on any guide page and paste the{" "}
                <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-amber-300">
                  /way
                </code>{" "}
                lines straight into in-game chat to plot every map pin and
                follow the TomTom arrow while checking off steps in your
                browser.
              </p>

              <div className="rounded-xl border border-slate-800 bg-[#090d14] p-4">
                <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <Terminal className="h-4 w-4 text-amber-400" />
                  Example Copied Waypoints
                </p>
                <pre className="overflow-x-auto font-mono text-xs leading-6 text-amber-200/90">
{`/way Eastern Plaguelands 81.4 59.8 Pick up starting quest at Light's Hope Chapel
/way Stratholme 31.2 13.0 Enter the dungeon and clear objective`}
                </pre>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl border border-slate-800 bg-[#0d121d] p-3.5 text-xs leading-relaxed text-slate-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>
                  <strong className="text-slate-100">Browser progress saves automatically:</strong>{" "}
                  Every guide page includes interactive checkboxes saved locally
                  in your browser so you never lose your place across sessions.
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Quick Troubleshooting */}
      <section className="card-surface rounded-2xl p-6 sm:p-7">
        <h2 className="font-fantasy flex items-center gap-2 text-xl font-bold text-slate-100">
          <HelpCircle className="h-5 w-5 text-amber-400" />
          Quick Troubleshooting
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-[#0d121d] p-4">
            <h3 className="text-sm font-semibold text-slate-100">
              Addon doesn&apos;t show up in the AddOns list?
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              WoW only scans for newly extracted addon folders on a full client
              launch. Close and restart World of Warcraft: Forever, then enable
              both <code className="font-mono text-slate-300">RXPGuides</code>{" "}
              and the ForeverRoutes folder on the character select screen.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#0d121d] p-4">
            <h3 className="text-sm font-semibold text-slate-100">
              Marked &ldquo;Out of Date&rdquo; after a server patch?
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              ForeverRoutes addons ship with{" "}
              <code className="font-mono text-amber-300">
                ## Interface: {SITE_CONFIG.wowInterfaceVersion}
              </code>
              . If WoW: Forever bumps its interface version before we update,
              check{" "}
              <strong className="text-slate-200">Load out of date AddOns</strong>{" "}
              in the AddOns menu.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-5">
          <p className="text-sm text-slate-400">
            Ready to grab a route or suggest the next one?
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/"
              className="gold-button inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold"
            >
              Browse Guides
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/request"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#0d121d] px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-amber-500/40 hover:text-amber-300"
            >
              Request a Route
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
