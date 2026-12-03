/**
 * Toggle monetization & partner placeholders across the site.
 * Flip to `true` when ready to enable the 728x90 top banner,
 * 300x250 sidebar ad slot, and reserved partner card.
 */
export const SHOW_MONETIZATION = false;

export const SITE_CONFIG = {
  name: "ForeverRoutes",
  tagline: "Free Custom Quest & Dungeon Guides for WoW: Forever",
  description:
    "Free custom quest & dungeon routes for World of Warcraft: Forever. Download plug-and-play .zip addon routes or use 1-click Copy Route, TomTom waypoints, and interactive checklists in your browser.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://foreverroutes.live",
  wowInterfaceVersion: "16001",
  addonInstallPath: "World of Warcraft\\_forever_\\Interface\\AddOns\\",
  megaPackFolderName: "RXP_ForeverRoutes",
} as const;
