import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for using ForeverRoutes guides, custom addon downloads, and community request tools.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/terms`,
  },
};

export default function TermsPage() {
  return (
    <article className="card-surface space-y-6 rounded-2xl p-6 sm:p-8">
      <header className="border-b border-slate-800/80 pb-5">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-amber-400">
          Legal &amp; Compliance
        </p>
        <h1 className="font-fantasy mt-2 text-3xl font-bold text-slate-50">
          Terms of Service
        </h1>
        <p className="mt-2 text-xs text-slate-400">
          Last updated: December 3, 2026
        </p>
      </header>

      <section className="space-y-3 text-sm leading-relaxed text-slate-300">
        <h2 className="font-fantasy text-xl font-bold text-slate-100">
          1. Acceptance of Terms
        </h2>
        <p>
          By accessing or downloading files from ForeverRoutes, you agree to be
          bound by these Terms of Service and our{" "}
          <Link href="/privacy" className="text-amber-400 hover:underline">
            Privacy Policy
          </Link>
          . If you do not agree with these terms, please discontinue use of the
          site.
        </p>
      </section>

      <section className="space-y-3 text-sm leading-relaxed text-slate-300">
        <h2 className="font-fantasy text-xl font-bold text-slate-100">
          2. Free Community Addons &amp; Guides
        </h2>
        <p>
          All custom Lua route files, addon{" "}
          <code className="font-mono text-amber-300">.zip</code> bundles, TomTom
          waypoints, and text walkthroughs on ForeverRoutes are provided free of
          charge for personal, non-commercial gameplay use. You may share links
          to ForeverRoutes guides with your guild or community, but you may not
          repackage or resell ForeverRoutes guides as paid products.
        </p>
      </section>

      <section className="space-y-3 text-sm leading-relaxed text-slate-300">
        <h2 className="font-fantasy text-xl font-bold text-slate-100">
          3. No Warranty &amp; Gameplay Changes
        </h2>
        <p>
          All guides and downloadable addon files are provided &ldquo;as
          is&rdquo; without warranty of any kind. Custom server patches, quest
          hotfixes, or addon engine updates in World of Warcraft: Forever may
          occasionally alter NPC locations, quest requirements, or client
          interface numbers. We strive to keep guides accurate, but we are not
          liable for in-game losses or client configuration issues.
        </p>
      </section>

      <section className="space-y-3 text-sm leading-relaxed text-slate-300">
        <h2 className="font-fantasy text-xl font-bold text-slate-100">
          4. Intellectual Property &amp; Third-Party Trademarks
        </h2>
        <p>
          World of Warcraft and Blizzard Entertainment are registered trademarks
          of Blizzard Entertainment, Inc. ForeverRoutes is an independent
          community website and is not affiliated with or endorsed by Blizzard
          Entertainment or any third-party addon creators.
        </p>
      </section>

      <section className="space-y-3 text-sm leading-relaxed text-slate-300">
        <h2 className="font-fantasy text-xl font-bold text-slate-100">
          5. External Links &amp; Partner Disclosures
        </h2>
        <p>
          ForeverRoutes may include third-party advertisements or clearly
          identified partner/affiliate links in the future. We are not
          responsible for the content, privacy practices, or availability of
          external websites.
        </p>
      </section>
    </article>
  );
}
