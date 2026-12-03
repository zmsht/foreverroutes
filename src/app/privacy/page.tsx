import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for ForeverRoutes, detailing browser storage, cookies, advertising, and data handling practices.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/privacy`,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <article className="card-surface space-y-6 rounded-2xl p-6 sm:p-8">
      <header className="border-b border-slate-800/80 pb-5">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-amber-400">
          Legal &amp; Compliance
        </p>
        <h1 className="font-fantasy mt-2 text-3xl font-bold text-slate-50">
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs text-slate-400">
          Last updated: December 3, 2026
        </p>
      </header>

      <section className="space-y-3 text-sm leading-relaxed text-slate-300">
        <h2 className="font-fantasy text-xl font-bold text-slate-100">
          1. Overview &amp; No-Account Policy
        </h2>
        <p>
          ForeverRoutes (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;the
          Site&rdquo;) is designed to be used without creating an account or
          logging in. We do not collect passwords, payment information, or
          require personal registration to browse or download guides.
        </p>
      </section>

      <section className="space-y-3 text-sm leading-relaxed text-slate-300">
        <h2 className="font-fantasy text-xl font-bold text-slate-100">
          2. Local Browser Storage (localStorage)
        </h2>
        <p>
          ForeverRoutes uses your browser&apos;s{" "}
          <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-amber-300">
            localStorage
          </code>{" "}
          strictly to improve your experience, such as saving your completed
          walkthrough checkboxes on guide pages and keeping track of route
          requests you submit from your device. This data stays in your browser
          and can be cleared at any time via your browser settings.
        </p>
      </section>

      <section className="space-y-3 text-sm leading-relaxed text-slate-300">
        <h2 className="font-fantasy text-xl font-bold text-slate-100">
          3. Advertising, Cookies &amp; Third-Party Services
        </h2>
        <p>
          To keep all guides free, ForeverRoutes reserves dedicated display
          advertising spaces and may display advertisements served by third-party
          ad networks, including Google AdSense, as well as clearly labeled
          affiliate or partner placements.
        </p>
        <p>
          Third-party vendors, including Google, may use cookies or similar
          technologies to serve ads based on a user&apos;s prior visits to this
          website or other websites. Google&apos;s use of advertising cookies
          enables it and its partners to serve ads to users based on their visit
          to ForeverRoutes and/or other sites on the Internet.
        </p>
        <p>
          Users may opt out of personalized advertising by visiting{" "}
          <a
            href="https://www.google.com/settings/ads"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-400 underline underline-offset-4 hover:text-amber-300"
          >
            Google Ads Settings
          </a>{" "}
          or{" "}
          <a
            href="https://www.aboutads.info/choices/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-400 underline underline-offset-4 hover:text-amber-300"
          >
            aboutads.info
          </a>
          .
        </p>
      </section>

      <section className="space-y-3 text-sm leading-relaxed text-slate-300">
        <h2 className="font-fantasy text-xl font-bold text-slate-100">
          4. Information You Voluntarily Submit
        </h2>
        <p>
          If you submit a route suggestion through our{" "}
          <Link href="/request" className="text-amber-400 hover:underline">
            Request a Route
          </Link>{" "}
          form, please avoid submitting sensitive personal information. Providing
          a player name or Discord handle is completely optional.
        </p>
      </section>

      <section className="space-y-3 text-sm leading-relaxed text-slate-300">
        <h2 className="font-fantasy text-xl font-bold text-slate-100">
          5. Changes to This Policy
        </h2>
        <p>
          We may update this Privacy Policy periodically to reflect new features
          or compliance requirements. Updates will be posted on this page with a
          revised &ldquo;Last updated&rdquo; date.
        </p>
      </section>
    </article>
  );
}
