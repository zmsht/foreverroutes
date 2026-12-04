import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { TopBannerAdSlot, RightSidebar } from "@/components/AdSlots";
import { Footer } from "@/components/Footer";
import { SHOW_MONETIZATION, SITE_CONFIG } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "WoW Forever",
    "World of Warcraft Forever",
    "WoW Forever guides",
    "custom quest routes",
    "custom dungeon guides",
    "ForeverRoutes",
    "in-game addon routes",
    "Pre-BiS guides",
  ],
  openGraph: {
    type: "website",
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="flex min-h-screen flex-col bg-[#0b0f17] font-sans text-slate-200 antialiased selection:bg-amber-500/30 selection:text-amber-200">
        <Navbar />
        {SHOW_MONETIZATION && <TopBannerAdSlot />}

        {SHOW_MONETIZATION ? (
          <div className="mx-auto w-full max-w-[1380px] flex-1 px-4 pt-6 pb-8 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
              <main className="min-w-0">{children}</main>
              <RightSidebar />
            </div>
          </div>
        ) : (
          <div className="mx-auto w-full max-w-6xl flex-1 px-4 pt-8 pb-10 sm:px-6 lg:px-8">
            <main className="min-w-0">{children}</main>
          </div>
        )}

        <Footer />
      </body>
    </html>
  );
}
