"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Menu, X } from "lucide-react";
import { SHOW_MONETIZATION } from "@/lib/site";

const NAV_LINKS = [
  { href: "/", label: "Guides" },
  { href: "/how-to-install", label: "How to Install" },
  { href: "/request", label: "Request a Route" },
  { href: "/about", label: "About" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/" || pathname.startsWith("/guides/");
    }
    return pathname === href;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0b0f17]/90 backdrop-blur-md">
      <div
        className={`mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8 ${
          SHOW_MONETIZATION ? "max-w-[1380px]" : "max-w-6xl"
        }`}
      >
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label="ForeverRoutes Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-400 shadow-[inset_0_1px_0_rgba(251,191,36,0.25)] transition-colors group-hover:border-amber-400/70 group-hover:bg-amber-500/15">
            <Compass className="h-5 w-5" strokeWidth={2.1} />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-fantasy text-lg font-bold tracking-wide text-slate-100">
              Forever<span className="text-amber-400">Routes</span>
            </span>
            <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-slate-400">
              WoW: Forever Routes
            </span>
          </div>
        </Link>

        {/* Desktop Nav — strictly 4 links, no login/register */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-amber-500/12 text-amber-400"
                    : "text-slate-300 hover:bg-slate-800/60 hover:text-slate-100"
                }`}
              >
                {link.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-amber-400"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#131926] text-slate-300 transition-colors hover:border-amber-500/40 hover:text-amber-400 md:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-800/80 bg-[#0e131e] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-amber-500/15 text-amber-400"
                      : "text-slate-300 hover:bg-slate-800/70 hover:text-slate-100"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
