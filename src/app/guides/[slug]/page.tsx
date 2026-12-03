import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Award,
  Calendar,
  Compass,
  MapPin,
  Shield,
  Swords,
  UserRound,
} from "lucide-react";
import {
  generatedGuides,
  getGuideBySlug,
  getRelatedGuides,
} from "@/data/generatedGuides";
import { SITE_CONFIG } from "@/lib/site";
import { GuideActions } from "@/components/GuideActions";
import { GuideWalkthrough } from "@/components/GuideWalkthrough";
import { GuideCard, getFactionBadgeClasses } from "@/components/GuideCard";

interface GuidePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return generatedGuides.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({
  params,
}: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    return {
      title: "Guide Not Found",
      description: "The requested WoW: Forever quest or dungeon guide could not be found.",
    };
  }

  const pageUrl = `${SITE_CONFIG.url}/guides/${guide.slug}`;

  return {
    title: `${guide.title} — WoW: Forever Guide (${guide.faction})`,
    description: guide.description,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: "article",
      url: pageUrl,
      title: `${guide.title} | ${SITE_CONFIG.name}`,
      description: guide.description,
      siteName: SITE_CONFIG.name,
      modifiedTime: guide.updatedAt,
    },
    twitter: {
      card: "summary_large_image",
      title: `${guide.title} | ${SITE_CONFIG.name}`,
      description: guide.description,
    },
  };
}

export default async function GuideDetailPage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const relatedGuides = getRelatedGuides(guide, 3);

  const howToJsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: guide.title,
    description: guide.description,
    tool: [
      {
        "@type": "HowToTool",
        name: "ForeverRoutes Addon Bundle or TomTom Waypoints (World of Warcraft: Forever)",
      },
    ],
    step: guide.steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: `Step ${index + 1}`,
      text: step.summary,
    })),
  };

  return (
    <article className="space-y-8">
      {/* Structured Data: JSON-LD HowTo Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-amber-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all guides
        </Link>
      </nav>

      {/* Header & Download Actions */}
      <header className="card-surface relative overflow-hidden rounded-2xl p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/60 to-transparent"
        />

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold ${getFactionBadgeClasses(
              guide.faction
            )}`}
          >
            <Shield className="h-3.5 w-3.5" />
            {guide.faction}
          </span>
          <span className="rounded-md border border-slate-700/80 bg-slate-800/70 px-2.5 py-1 text-xs font-medium text-slate-300">
            {guide.category}
          </span>
          <span className="inline-flex items-center gap-1 rounded-md border border-slate-800 bg-[#0b0f17] px-2.5 py-1 font-mono text-xs text-slate-400">
            <Calendar className="h-3.5 w-3.5 text-amber-400/80" />
            Updated {guide.updatedAt}
          </span>
        </div>

        <h1 className="font-fantasy mt-4 text-3xl font-bold text-slate-50 sm:text-4xl">
          {guide.title}
        </h1>

        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {guide.description}
        </p>
      </header>

      {/* Quick Facts Summary Grid */}
      <section aria-label="Quick Facts" className="space-y-3">
        <h2 className="font-fantasy text-xl font-bold text-slate-100">
          Quick Facts
        </h2>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
          <div className="card-surface rounded-xl p-4">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <Swords className="h-3.5 w-3.5 text-amber-400" />
              Level Range
            </p>
            <p className="mt-1.5 font-mono text-base font-bold text-slate-100">
              {guide.quickFacts.levelRange}
            </p>
          </div>

          <div className="card-surface rounded-xl p-4">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <Shield className="h-3.5 w-3.5 text-amber-400" />
              Faction
            </p>
            <p className="mt-1.5 text-base font-bold text-slate-100">
              {guide.quickFacts.faction}
            </p>
          </div>

          <div className="card-surface rounded-xl p-4">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <UserRound className="h-3.5 w-3.5 text-amber-400" />
              Starting NPC
            </p>
            <p className="mt-1.5 text-base font-bold text-slate-100">
              {guide.quickFacts.startingNpc}
            </p>
          </div>

          <div className="card-surface rounded-xl p-4">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-amber-400" />
              Location
            </p>
            <p className="mt-1.5 text-base font-bold text-slate-100">
              {guide.quickFacts.location}
            </p>
          </div>

          <div className="card-surface rounded-xl p-4 sm:col-span-2 xl:col-span-4">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <Award className="h-3.5 w-3.5 text-amber-400" />
              Key Rewards
            </p>
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {guide.quickFacts.keyRewards.map((reward) => (
                <li
                  key={reward}
                  className="rounded-lg border border-amber-500/25 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-200"
                >
                  {reward}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Primary Action Buttons below Quick Facts */}
      <section aria-label="Guide download and waypoints">
        <GuideActions guide={guide} />
      </section>

      {/* Interactive Step-by-Step Walkthrough */}
      <GuideWalkthrough slug={guide.slug} steps={guide.steps} />

      {/* Related Guides */}
      <section
        aria-label="Related guides"
        className="border-t border-slate-800/80 pt-8"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-fantasy text-2xl font-bold text-slate-100">
            Related Guides
          </h2>
          <Link
            href="/"
            className="text-sm font-medium text-amber-400 hover:underline"
          >
            Browse all routes →
          </Link>
        </div>

        {relatedGuides.length > 0 ? (
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {relatedGuides.map((related) => (
              <GuideCard key={related.slug} guide={related} />
            ))}
          </div>
        ) : (
          <div className="card-surface mt-5 flex flex-col items-center justify-between gap-4 rounded-xl p-6 sm:flex-row">
            <div className="flex items-center gap-3">
              <Compass className="h-6 w-6 text-amber-400" />
              <p className="text-sm text-slate-300">
                More WoW: Forever routes are in development. Need a specific
                chain next?
              </p>
            </div>
            <Link
              href="/request"
              className="gold-button shrink-0 rounded-lg px-4 py-2 text-xs font-bold"
            >
              Request a Route
            </Link>
          </div>
        )}
      </section>
    </article>
  );
}
