import Link from "next/link";
import { Compass } from "lucide-react";
import { SHOW_MONETIZATION } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-slate-800/80 bg-[#090d14]">
      <div
        className={`mx-auto px-4 py-10 sm:px-6 lg:px-8 ${
          SHOW_MONETIZATION ? "max-w-[1380px]" : "max-w-6xl"
        }`}
      >
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-md">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-500/35 bg-amber-500/10 text-amber-400">
                <Compass className="h-4 w-4" />
              </span>
              <span className="font-fantasy text-base font-bold tracking-wide text-slate-100">
                Forever<span className="text-amber-400">Routes</span>
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Free community-built custom quest &amp; dungeon routes for World
              of Warcraft: Forever — downloadable as plug-and-play addon{" "}
              <code className="rounded bg-slate-800/90 px-1.5 py-0.5 font-mono text-xs text-amber-300">
                .zip
              </code>{" "}
              bundles, TomTom waypoints, and interactive browser checklists.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-6 text-sm">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Navigation
              </h2>
              <ul className="mt-3 space-y-2 text-slate-400">
                <li>
                  <Link href="/" className="transition-colors hover:text-amber-400">
                    Guides
                  </Link>
                </li>
                <li>
                  <Link
                    href="/how-to-install"
                    className="transition-colors hover:text-amber-400"
                  >
                    How to Install
                  </Link>
                </li>
                <li>
                  <Link
                    href="/request"
                    className="transition-colors hover:text-amber-400"
                  >
                    Request a Route
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Site &amp; Legal
              </h2>
              <ul className="mt-3 space-y-2 text-slate-400">
                <li>
                  <Link
                    href="/about"
                    className="transition-colors hover:text-amber-400"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="transition-colors hover:text-amber-400"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="transition-colors hover:text-amber-400"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sitemap.xml"
                    className="transition-colors hover:text-amber-400"
                  >
                    Sitemap
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} ForeverRoutes. All custom route guides are free to use.</p>
          <p>
            Not affiliated with Blizzard Entertainment or any third-party addon
            authors. All trademarks belong to their respective owners.
          </p>
        </div>
      </div>
    </footer>
  );
}
