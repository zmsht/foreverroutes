export type GuideCategory =
  | "Custom Dungeons"
  | "Class Quests"
  | "Bag Quests"
  | "Pre-BiS & Tier 0.5";

export type GuideFaction = "Alliance" | "Horde" | "Both";

export interface GuideStep {
  /** Unique identifier within the guide (used for localStorage checkbox persistence). */
  id: string;
  /** Short, actionable title for the step. */
  title: string;
  /** Detailed step instructions. */
  description: string;
  /** Zone or subzone where this step takes place. */
  location?: string;
  /** Optional TomTom / map coordinates, e.g. "42.6, 58.1". */
  coordinates?: string;
  /** Optional target NPC, boss, or object name. */
  npc?: string;
  /** Optional tactical tip or warning callout. */
  tip?: string;
}

export interface GuideQuickFacts {
  levelRange: string;
  faction: GuideFaction;
  startingNpc: string;
  location: string;
  keyRewards: string[];
}

export interface Guide {
  /** URL-safe slug used at /guides/[slug] and for addon filenames. */
  slug: string;
  /** Display title for the guide card, page heading, and SEO metadata. */
  title: string;
  /** Short summary shown on cards, OpenGraph tags, and addon .toc notes. */
  description: string;
  /** Primary guide category for filtering. */
  category: GuideCategory;
  /** Eligible faction(s). */
  faction: GuideFaction;
  /** Level range badge text, e.g. "55–60" or "20+". */
  levelRange: string;
  /** Searchable zone tags, e.g. ["Eastern Plaguelands", "Stratholme"]. */
  zones: string[];
  /** Optional searchable class tags, e.g. ["Warrior", "Paladin"]. Omit or use ["All"] for all classes. */
  classes?: string[];
  /** Optional estimated completion duration, e.g. "~45 mins". */
  estimatedTime?: string;
  /** Last updated date in YYYY-MM-DD format (used in sitemap and structured data). */
  updatedAt: string;
  /** Quick Facts grid displayed at the top of /guides/[slug]. */
  quickFacts: GuideQuickFacts;
  /** Full addon Lua guide string packaged into the downloadable addon .zip. */
  rawLua: string;
  /** Optional custom .lua filename (defaults to "<slug>.lua"). */
  luaFileName?: string;
  /** Ordered walkthrough steps rendered with interactive localStorage checkboxes. */
  steps: GuideStep[];
}

export const GUIDE_CATEGORIES: readonly GuideCategory[] = [
  "Custom Dungeons",
  "Class Quests",
  "Bag Quests",
  "Pre-BiS & Tier 0.5",
] as const;

export const GUIDE_FACTIONS: readonly GuideFaction[] = [
  "Alliance",
  "Horde",
  "Both",
] as const;

const ROGUE_50_CLASS_QUEST_LUA = String.raw`RXPGuides.RegisterGuide("ForeverRoutes", [[
#classic
#forever
<< Alliance
#version 1
#group ForeverRoutes
#name 50-52 Rogue Class Quest (A Simple Request)
#displayname 50-52 Rogue Class Quest (A Simple Request)

-- ============================================================================
-- PHASE 1: STORMWIND -> RAVENHOLDT MANOR
-- ============================================================================

step
    .goto Stormwind City,80.28,68.57
    >>Talk to |cRXP_FRIENDLY_Lord Tony Romano|r inside the Command Center in Old Town (or your Rogue Trainer in Ironforge/Darnassus).
    >>|cRXP_WARN_Rogue Prep:|r Stock up on |cRXP_LOOT_Flash Powder|r (for Vanish on Timbermaw), |cRXP_LOOT_Blinding Powder|r, |cRXP_LOOT_Instant/Deadly Poisons|r, and |cRXP_LOOT_Thieves' Tools|r before departing.
    .accept 8233 >> Accept A Simple Request
    .target Lord Tony Romano

step
    .goto Stormwind City,66.20,62.20
    >>Head to the Stormwind Flight Master (|cRXP_FRIENDLY_Dungar Longdrink|r) and fly north to |cFFfa9602Southshore|r in Hillsbrad Foothills.
    .fly Southshore >> Fly to Southshore
    .target Dungar Longdrink

step
    .goto Hillsbrad Foothills,75.51,23.52,25,0
    .goto Hillsbrad Foothills,77.82,19.27,20,0
    .goto Alterac Mountains,81.71,77.48,25,0
    .goto Alterac Mountains,86.03,78.88
    >>Ride east across Hillsbrad Foothills, take the hidden cave tunnel at (77.8, 19.3) up into Ravenholdt Manor, and enter the main building.
    >>Talk to |cRXP_FRIENDLY_Lord Jorach Ravenholdt|r.
    >>|cRXP_WARN_Rogue Tip:|r If you are leveling Lockpicking or Ravenholdt rep, pickpocket Syndicate mobs nearby or open Locked Junkboxes while you are here.
    .turnin 8233 >> Turn in A Simple Request
    .accept 8234 >> Accept Sealed Azure Bag
    .target Lord Jorach Ravenholdt

-- ============================================================================
-- PHASE 2: TRAVEL TO KALIMDOR -> AZSHARA
-- ============================================================================

step
    .goto Hillsbrad Foothills,49.30,52.30
    >>Ride back to Southshore and talk to |cRXP_FRIENDLY_Darla Harris|r to fly south to |cFFfa9602Menethil Harbor|r in Wetlands.
    .fly Menethil Harbor >> Fly to Menethil Harbor
    .zoneskip Darkshore
    .zoneskip Azshara
    .target Darla Harris

step
    .goto Wetlands,7.10,57.96,30,0
    .goto Wetlands,4.61,57.26,15
    >>Walk onto the northern dock in Menethil Harbor and take the boat across the sea to |cFFfa9602Auberdine|r in Darkshore.
    .zone Darkshore >> Take the boat to Auberdine (Darkshore)
    .zoneskip Azshara

step
    .goto Darkshore,36.34,45.58
    >>Talk to |cRXP_FRIENDLY_Caylais Moonfeather|r in Auberdine and fly southeast to |cFFfa9602Talrendis Point|r in Azshara.
    .fly Talrendis Point >> Fly to Talrendis Point (Azshara)
    .zoneskip Azshara
    .target Caylais Moonfeather

step
    .goto Azshara,43.77,25.56,50,0
    .goto Azshara,41.49,19.55,50,0
    .goto Azshara,43.77,25.56
    >>Ride northeast into the Ursolan furbolg camp in northern Azshara.
    >>|cRXP_WARN_Rogue Pick Pocket Tip:|r Use |cRXP_FRIENDLY_Stealth|r and |cRXP_FRIENDLY_Pick Pocket|r on a |cRXP_ENEMY_Timbermaw Shaman|r to steal the |cRXP_LOOT_Sealed Azure Bag|r. |cRXP_WARN_DO NOT KILL THEM|r if you want to preserve Timbermaw Hold reputation! (If already Neutral/Friendly, temporarily check "At War" in your Reputation tab, Pick Pocket, then |cRXP_FRIENDLY_Vanish|r or Sprint out if resisted.)
    .complete 8234,1 >> Pick Pocket a Timbermaw Shaman for the Sealed Azure Bag
    .collect 19775,1,8234,1
    .target Timbermaw Shaman

step
    .goto Azshara,28.11,50.09,20,0
    .goto Azshara,29.71,40.52
    >>Ride southwest to |cRXP_FRIENDLY_Sanath Lim-yo|r at (28.1, 50.1) to teleport up the cliff, then enter the tower and talk to |cRXP_FRIENDLY_Archmage Xylem|r at (29.7, 40.5).
    .turnin 8234 >> Turn in Sealed Azure Bag
    .accept 8235 >> Accept Encoded Fragments
    .target Archmage Xylem

step
    .goto Azshara,66.10,22.93,60,0
    .goto Azshara,72.71,23.53,60,0
    .goto Azshara,73.40,25.20,60,0
    .goto Azshara,80.13,24.75,60,0
    .goto Azshara,73.40,25.20
    >>Ride northeast to the woods of Legash Encampment / Bitter Reaches and hunt |cRXP_ENEMY_Forest Oozes|r.
    >>|cRXP_WARN_Rogue Double-Dip Tip:|r Always |cRXP_FRIENDLY_Pick Pocket|r every |cRXP_ENEMY_Forest Ooze|r from Stealth BEFORE opening on it - you can steal an |cRXP_LOOT_Encoded Fragment|r AND loot another off the corpse, cutting the farm in half!
    .complete 8235,1 >> Collect 10 Encoded Fragments from Forest Oozes
    .collect 20023,10,8235,1
    .target Forest Ooze

step
    .goto Azshara,28.11,50.09,20,0
    .goto Azshara,29.71,40.52
    >>Teleport back up via |cRXP_FRIENDLY_Sanath Lim-yo|r (28.1, 50.1) and return to |cRXP_FRIENDLY_Archmage Xylem|r (29.7, 40.5).
    .turnin 8235 >> Turn in Encoded Fragments
    .accept 8236 >> Accept The Azure Key
    .target Archmage Xylem

-- ============================================================================
-- PHASE 3: RETURN TO EASTERN KINGDOMS -> SUNKEN TEMPLE -> RAVENHOLDT REWARD
-- ============================================================================

step
    .goto Azshara,11.90,77.60
    >>Ride southwest to |cFFfa9602Talrendis Point|r and fly back to |cFFfa9602Auberdine|r (or Hearthstone directly to Stormwind/Ironforge and skip to Nethergarde Keep).
    .fly Auberdine >> Fly to Auberdine
    .zoneskip Wetlands
    .zoneskip Blasted Lands
    .zoneskip Swamp of Sorrows
    .target Jarrodenus

step
    .goto Darkshore,32.40,43.80,15
    >>Walk out to the southern dock in Auberdine and take the boat back to |cFFfa9602Menethil Harbor|r (Wetlands).
    .zone Wetlands >> Take the boat to Menethil Harbor (Wetlands)
    .zoneskip Blasted Lands
    .zoneskip Swamp of Sorrows

step
    .goto Wetlands,9.49,59.69
    >>Talk to |cRXP_FRIENDLY_Shellei Brondir|r in Menethil Harbor (or your Stormwind/Ironforge Flight Master if you Hearthed) and fly south to |cFFfa9602Nethergarde Keep|r in Blasted Lands.
    .fly Nethergarde Keep >> Fly to Nethergarde Keep
    .zoneskip Swamp of Sorrows
    .target Shellei Brondir

step
    .goto Swamp of Sorrows,69.36,56.89,20,0
    .goto Swamp of Sorrows,70.54,49.78,20,0
    .goto Swamp of Sorrows,76.85,38.82
    >>Ride north from Nethergarde Keep into |cFFfa9602Swamp of Sorrows|r and enter |cFFfa9602The Temple of Atal'Hakkar (Sunken Temple)|r with a 5-man group (swim down the sunken entrance at 70.5, 49.8 and follow the halls down to the portal).
    >>Defeat the green drake boss |cRXP_ENEMY_Morphaz|r and loot the |cRXP_LOOT_Azure Key|r.
    >>|cRXP_WARN_Rogue Tip:|r Watch your threat and positioning on Morphaz's |cRXP_WARN_Corrosive Acid / Wing Flap|r; keep |cRXP_FRIENDLY_Feint|r and |cRXP_FRIENDLY_Evasion|r ready, and bring |cRXP_LOOT_Anti-Venom|r for poisons in ST.
    .complete 8236,1 >> Defeat Morphaz in Sunken Temple and loot the Azure Key
    .collect 20022,1,8236,1
    .target Morphaz

step
    .goto Blasted Lands,65.50,24.40
    >>Exit Sunken Temple, ride south back to Nethergarde Keep, and talk to |cRXP_FRIENDLY_Alexandra Constantine|r to fly north to |cFFfa9602Southshore|r in Hillsbrad Foothills.
    .fly Southshore >> Fly to Southshore
    .zoneskip Hillsbrad Foothills
    .zoneskip Alterac Mountains
    .target Alexandra Constantine

step
    .goto Hillsbrad Foothills,75.51,23.52,25,0
    .goto Hillsbrad Foothills,77.82,19.27,20,0
    .goto Alterac Mountains,81.71,77.48,25,0
    .goto Alterac Mountains,86.03,78.88
    >>Ride east through the Hillsbrad tunnel (77.8, 19.3) back into Ravenholdt Manor and talk to |cRXP_FRIENDLY_Lord Jorach Ravenholdt|r.
    >>|cRXP_WARN_Rogue Pre-BiS Reward Choice:|r
    >>- |cRXP_LOOT_Whisperwalk Boots|r (+Stealth level - huge utility for stealth runs & PvP!)
    >>- |cRXP_LOOT_Ebon Mask|r (Strong pre-raid Leather Helm: AP/Crit/Stam)
    >>- |cRXP_LOOT_Duskbat Drape|r (Agility + Hit/Fall-damage reduction Cloak)
    .turnin 8236 >> Turn in The Azure Key
    .target Lord Jorach Ravenholdt
]], "Alliance")`;

/**
 * Add published ForeverRoutes guides below.
 * Any entry added here automatically appears on:
 *  - Home page grid & filters (/)
 *  - Dynamic guide page (/guides/[slug]) with SEO metadata, HowTo JSON-LD,
 *    Download Addon (.zip), and Copy TomTom Waypoints
 *  - Dynamic XML sitemap (/sitemap.xml)
 */
export const guides: Guide[] = [
  {
    slug: "alliance-rogue-50-class-quest",
    title: "Level 50 Alliance Rogue Class Quest (A Simple Request → The Azure Key)",
    description:
      "Complete Level 50–52 Alliance Rogue class quest walkthrough from Lord Tony Romano and Ravenholdt Manor to Archmage Xylem in Azshara and Morphaz in Sunken Temple — with full step-by-step arrows, Pick Pocket tips to save Timbermaw rep, and Forest Ooze double-dipping.",
    category: "Class Quests",
    faction: "Alliance",
    levelRange: "50–52",
    zones: [
      "Stormwind City",
      "Hillsbrad Foothills",
      "Alterac Mountains",
      "Wetlands",
      "Darkshore",
      "Azshara",
      "Blasted Lands",
      "Swamp of Sorrows",
      "Sunken Temple",
    ],
    classes: ["Rogue"],
    estimatedTime: "~1.5 hrs (incl. ST)",
    updatedAt: "2026-12-03",
    luaFileName: "50_Alliance_Rogue_Class_Quest.lua",
    quickFacts: {
      levelRange: "50–52",
      faction: "Alliance",
      startingNpc: "Lord Tony Romano (Stormwind Rogue Trainer)",
      location: "Stormwind City — Old Town (80.3, 68.6)",
      keyRewards: [
        "Whisperwalk Boots (+Stealth Level)",
        "Ebon Mask (AP / Crit / Stam Helm)",
        "Duskbat Drape (Agility + Hit Cloak)",
      ],
    },
    rawLua: ROGUE_50_CLASS_QUEST_LUA,
    steps: [
      {
        id: "step-1-simple-request",
        title: "Accept A Simple Request & Stock Rogue Supplies",
        description:
          "Talk to Lord Tony Romano inside the Command Center in Old Town (or your Rogue Trainer in Ironforge/Darnassus) to accept A Simple Request (Quest ID 8233).",
        location: "Stormwind City",
        coordinates: "80.28, 68.57",
        npc: "Lord Tony Romano",
        tip: "Stock up on Flash Powder (for Vanish on Timbermaw), Blinding Powder, Instant/Deadly Poisons, and Thieves' Tools before heading out.",
      },
      {
        id: "step-2-fly-southshore",
        title: "Fly North to Southshore",
        description:
          "Head to the Stormwind Flight Master and fly north to Southshore in Hillsbrad Foothills.",
        location: "Stormwind City",
        coordinates: "66.20, 62.20",
        npc: "Dungar Longdrink",
      },
      {
        id: "step-3-ravenholdt-manor",
        title: "Turn In A Simple Request & Accept Sealed Azure Bag",
        description:
          "Ride east across Hillsbrad Foothills, take the hidden cave tunnel at (77.8, 19.3) up into Ravenholdt Manor, and enter the main building. Talk to Lord Jorach Ravenholdt to turn in A Simple Request (8233) and accept Sealed Azure Bag (8234).",
        location: "Alterac Mountains",
        coordinates: "86.03, 78.88",
        npc: "Lord Jorach Ravenholdt",
        tip: "If you are leveling Lockpicking or Ravenholdt rep, pickpocket Syndicate mobs nearby or open Locked Junkboxes while you are here.",
      },
      {
        id: "step-4-fly-menethil",
        title: "Fly from Southshore to Menethil Harbor",
        description:
          "Ride back to Southshore and talk to Flight Master Darla Harris to fly south to Menethil Harbor in Wetlands.",
        location: "Hillsbrad Foothills",
        coordinates: "49.30, 52.30",
        npc: "Darla Harris",
      },
      {
        id: "step-5-boat-auberdine",
        title: "Take the Menethil Harbor Boat to Auberdine",
        description:
          "Walk onto the northern dock in Menethil Harbor and take the boat across the sea to Auberdine in Darkshore.",
        location: "Wetlands",
        coordinates: "4.61, 57.26",
      },
      {
        id: "step-6-fly-talrendis",
        title: "Fly from Auberdine to Talrendis Point (Azshara)",
        description:
          "Talk to Flight Master Caylais Moonfeather in Auberdine and fly southeast to Talrendis Point in southwestern Azshara.",
        location: "Darkshore",
        coordinates: "36.34, 45.58",
        npc: "Caylais Moonfeather",
      },
      {
        id: "step-7-sealed-azure-bag",
        title: "Pick Pocket a Timbermaw Shaman for Sealed Azure Bag",
        description:
          "Ride northeast into the Ursolan furbolg camp in northern Azshara and Pick Pocket a Timbermaw Shaman from Stealth to steal the Sealed Azure Bag (Quest 8234).",
        location: "Azshara",
        coordinates: "43.77, 25.56",
        npc: "Timbermaw Shaman",
        tip: "DO NOT kill the Timbermaw furbolgs if you want to preserve Timbermaw Hold reputation. If you are already Neutral/Friendly, temporarily toggle 'At War' in your Reputation tab, Pick Pocket, then Vanish or Sprint out if resisted.",
      },
      {
        id: "step-8-xylem-encoded-fragments",
        title: "Teleport to Archmage Xylem & Accept Encoded Fragments",
        description:
          "Ride southwest to Sanath Lim-yo at (28.1, 50.1) to teleport up the cliff, then enter the tower and talk to Archmage Xylem to turn in Sealed Azure Bag (8234) and accept Encoded Fragments (8235).",
        location: "Azshara",
        coordinates: "29.71, 40.52",
        npc: "Archmage Xylem",
      },
      {
        id: "step-9-forest-oozes",
        title: "Collect 10 Encoded Fragments from Forest Oozes",
        description:
          "Ride northeast to the woods of Legash Encampment / Bitter Reaches and hunt Forest Oozes until you have collected 10 Encoded Fragments for Quest 8235.",
        location: "Azshara",
        coordinates: "73.40, 25.20",
        npc: "Forest Ooze",
        tip: "Rogue Double-Dip Tip: Always Pick Pocket every Forest Ooze from Stealth BEFORE opening on it — you can steal an Encoded Fragment AND loot a second one off the corpse, cutting the farm in half!",
      },
      {
        id: "step-10-xylem-azure-key",
        title: "Return to Archmage Xylem & Accept The Azure Key",
        description:
          "Ride back to Sanath Lim-yo (28.1, 50.1), teleport up to the tower, and talk to Archmage Xylem to turn in Encoded Fragments (8235) and accept The Azure Key (8236).",
        location: "Azshara",
        coordinates: "29.71, 40.52",
        npc: "Archmage Xylem",
      },
      {
        id: "step-11-fly-auberdine-return",
        title: "Fly to Auberdine (or Hearth to Eastern Kingdoms)",
        description:
          "Ride southwest to Talrendis Point and fly back to Auberdine — or Hearthstone directly to Stormwind/Ironforge to skip the boat crossing.",
        location: "Azshara",
        coordinates: "11.90, 77.60",
        npc: "Jarrodenus",
      },
      {
        id: "step-12-boat-menethil",
        title: "Take the Auberdine Boat to Menethil Harbor",
        description:
          "Walk out to the southern dock in Auberdine and take the boat back to Menethil Harbor in Wetlands.",
        location: "Darkshore",
        coordinates: "32.40, 43.80",
      },
      {
        id: "step-13-fly-nethergarde",
        title: "Fly to Nethergarde Keep (Blasted Lands)",
        description:
          "Talk to Flight Master Shellei Brondir in Menethil Harbor (or Stormwind/Ironforge if you Hearthed) and fly south to Nethergarde Keep.",
        location: "Wetlands",
        coordinates: "9.49, 59.69",
        npc: "Shellei Brondir",
      },
      {
        id: "step-14-sunken-temple-morphaz",
        title: "Defeat Morphaz in Sunken Temple & Loot the Azure Key",
        description:
          "Ride north from Nethergarde Keep into Swamp of Sorrows and enter The Temple of Atal'Hakkar (swim down the sunken entrance at 70.5, 49.8) with a 5-man group. Defeat the green drake boss Morphaz and loot the Azure Key (Quest 8236).",
        location: "Swamp of Sorrows",
        coordinates: "70.54, 49.78",
        npc: "Morphaz",
        tip: "Watch your threat and positioning on Morphaz's Corrosive Acid / Wing Flap. Keep Feint and Evasion ready, and bring Anti-Venom for Sunken Temple poisons.",
      },
      {
        id: "step-15-fly-southshore-final",
        title: "Fly from Nethergarde Keep Back to Southshore",
        description:
          "Exit Sunken Temple, ride south to Nethergarde Keep, and talk to Flight Master Alexandra Constantine to fly north to Southshore.",
        location: "Blasted Lands",
        coordinates: "65.50, 24.40",
        npc: "Alexandra Constantine",
      },
      {
        id: "step-16-ravenholdt-final-reward",
        title: "Return to Ravenholdt Manor & Claim Your Rogue Class Reward",
        description:
          "Ride east through the Hillsbrad tunnel (77.8, 19.3) back into Ravenholdt Manor and turn in The Azure Key (8236) to Lord Jorach Ravenholdt.",
        location: "Alterac Mountains",
        coordinates: "86.03, 78.88",
        npc: "Lord Jorach Ravenholdt",
        tip: "Reward Choice: Whisperwalk Boots (+Stealth level — huge utility for stealth runs & PvP), Ebon Mask (strong pre-raid AP/Crit/Stam leather helm), or Duskbat Drape (Agility + Hit cloak with fall-damage reduction).",
      },
    ],
  },
];

export function getGuideBySlug(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}

export function getRelatedGuides(currentGuide: Guide, limit = 3): Guide[] {
  const candidates = guides.filter((g) => g.slug !== currentGuide.slug);

  return candidates
    .sort((a, b) => {
      const aScore =
        (a.category === currentGuide.category ? 2 : 0) +
        (a.faction === currentGuide.faction || a.faction === "Both" ? 1 : 0);
      const bScore =
        (b.category === currentGuide.category ? 2 : 0) +
        (b.faction === currentGuide.faction || b.faction === "Both" ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, limit);
}
