export type GuideCategory =
  | "Bag Quests"
  | "Class Quests"
  | "Custom Dungeons"
  | "Leveling"
  | "Pre-BiS & Attunements"
  | "Professions"
  | "Reputations & PvP";

export type GuideFaction = "Alliance" | "Horde" | "Both";

export type StepAction =
  | "Accept"
  | "Turn in"
  | "Kill"
  | "Loot"
  | "Pick Pocket"
  | "Farm"
  | "Clear"
  | "Talk to"
  | "Deliver"
  | "Complete"
  | "Fly"
  | "Travel";

export interface GuideQuickFacts {
  levelRange: string;
  faction: GuideFaction;
  startingNpc: string;
  location: string;
  keyRewards: string[];
}

export interface WaypointCoord {
  zone: string;
  x: number;
  y: number;
  /** Optional arrival radius for intermediate pathing waypoints in RXPGuides. */
  radius?: number;
}

export interface RawGuideStep {
  /** Unique identifier within the guide (used for localStorage checkbox persistence). */
  id: string;
  /** Primary verb for concise web step formatting and Lua directive generation. */
  action: StepAction;
  /** Quest, mob, item, or objective name. */
  name: string;
  /** NPC, boss, or mob target name (used for web text and Lua `.target`). */
  target?: string;
  /** Optional subzone name (e.g. "Old Town", "Booty Bay", "Tyr's Hand"). */
  subzone?: string;
  /** Exact Vanilla / WoW: Forever zone name matching TomTom and RXPGuides map IDs. */
  zone: string;
  /** Map X coordinate (0–100). */
  x: number;
  /** Map Y coordinate (0–100). */
  y: number;
  /** Verified Classic quest ID. When present, emits `.accept`/`.turnin`/`.complete` in Lua; when omitted, emits safe manual text steps. */
  questId?: number;
  /** Quest objective index for `.complete <questId>,<objective>` when action is Kill/Loot/Pick Pocket/Farm/Clear/Complete. */
  completeObjective?: number;
  /** Optional item ID + quantity for `.collect <itemId>,<qty>,<questId>,1`. */
  collectItemId?: number;
  collectQty?: number;
  /** Optional second quest accepted immediately at the same NPC (e.g. after a turn-in). */
  alsoAcceptQuestId?: number;
  alsoAcceptName?: string;
  /** Optional extra intermediate `.goto` waypoints (tunnels, teleporters, camp loops) emitted before the final `.goto`. */
  extraWaypoints?: WaypointCoord[];
  /** Optional faction restriction inside a "Both" faction guide (emits `<< Alliance` or `<< Horde` in Lua). */
  factionOnly?: "Alliance" | "Horde";
  /** Marks an optional step (`#optional` in Lua and subtle tag on web). */
  optional?: boolean;
  /** When true, included ONLY in Format 3 (RXPGuides .lua inside .zip) for flight/boat arrow pathing — skipped on Web and TomTom. */
  rxpOnly?: boolean;
  /** Optional RXPGuides `.fly <Destination>` directive (used on flight steps). */
  flyTo?: string;
  /** Optional RXPGuides `.zone <ZoneName>` directive (auto-completes boat/zeppelin step upon zone arrival). */
  zoneTarget?: string;
  /** Optional RXPGuides `.zoneskip <ZoneName>` directives so shortcuts (Hearthstone/portals) skip travel steps automatically. */
  zoneskip?: string[];
  /** Optional concise tactical tip. */
  tip?: string;
  /** Optional explicit one-line web summary override; auto-generated if omitted. */
  webSummary?: string;
  /** Optional explicit TomTom waypoint label; auto-generated if omitted. */
  tomtomLabel?: string;
}

export interface RawGuide {
  /** Display order on the homepage (lower appears first). */
  order: number;
  /** URL-safe slug used at /guides/[slug], /addons/[slug].zip, and ForeverRoutes_[Slug]. */
  slug: string;
  /** Display title for cards, page heading, SEO metadata, and addon .toc title. */
  title: string;
  /** Short summary shown on cards, OpenGraph tags, and addon .toc notes. */
  description: string;
  /** Primary guide category for filtering. */
  category: GuideCategory;
  /** Eligible faction(s). */
  faction: GuideFaction;
  /** Level range badge text, e.g. "35–48". */
  levelRange: string;
  /** Searchable zone tags. */
  zones: string[];
  /** Optional searchable class tags. */
  classes?: string[];
  /** Optional estimated completion duration, e.g. "~2.5 hours". */
  estimatedTime?: string;
  /** Last updated date in YYYY-MM-DD format. */
  updatedAt: string;
  /** Quick Facts grid displayed at the top of /guides/[slug]. */
  quickFacts: GuideQuickFacts;
  /** Concise, direct route steps (no travel/flight filler). */
  steps: RawGuideStep[];
}

export interface GeneratedGuideStep {
  id: string;
  /** Concise one-line web step, e.g. "Accept Supply and Demand from Drizzlik in Booty Bay, Stranglethorn Vale (28.3, 77.6)". */
  summary: string;
  zone: string;
  coordinates: string;
  optional?: boolean;
  factionOnly?: "Alliance" | "Horde";
  tip?: string;
}

export interface GeneratedGuide {
  slug: string;
  title: string;
  description: string;
  category: GuideCategory;
  faction: GuideFaction;
  levelRange: string;
  zones: string[];
  classes?: string[];
  estimatedTime?: string;
  updatedAt: string;
  quickFacts: GuideQuickFacts;
  /** Direct static URL to the pre-built .zip in public/addons/[slug].zip. */
  addonDownloadUrl: string;
  /** Pre-built zip filename, e.g. "journeyman-bag-run-alliance.zip". */
  addonFileName: string;
  /** Addon folder name inside the zip: ForeverRoutes_[Slug]. */
  addonFolderName: string;
  /** Pre-formatted newline-separated TomTom /way commands. */
  tomtomWaypoints: string;
  /** Number of generated /way commands. */
  waypointCount: number;
  /** Compact one-line web checklist steps. */
  steps: GeneratedGuideStep[];
}

export const GUIDE_CATEGORIES: readonly GuideCategory[] = [
  "Bag Quests",
  "Class Quests",
  "Custom Dungeons",
  "Leveling",
  "Pre-BiS & Attunements",
  "Professions",
  "Reputations & PvP",
] as const;

export const GUIDE_FACTIONS: readonly GuideFaction[] = [
  "Alliance",
  "Horde",
  "Both",
] as const;
