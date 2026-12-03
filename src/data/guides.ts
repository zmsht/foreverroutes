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

const JOURNEYMAN_BAG_RUN_ALLIANCE_LUA = String.raw`RXPGuides.RegisterGuide("ForeverRoutes", [[
#classic
#forever
<< Alliance
#version 1
#group ForeverRoutes
#name 35-48 Alliance 14-16 Slot Bag Route
#displayname 35-48 Alliance 14-16 Slot Bag Route

-- ============================================================================
-- LEG 1: STRANGLETHORN VALE (BOOTY BAY) -> 14-SLOT JOURNEYMAN'S BACKPACK
-- ============================================================================

step
    .goto Stranglethorn Vale,28.30,77.60
    >>Travel south through Duskwood into Stranglethorn Vale (or fly directly to |cFFfa9602Booty Bay|r) and locate |cRXP_FRIENDLY_Drizzlik|r on the upper waterfront boardwalk.
    >>Pick up |cRXP_FRIENDLY_Supply and Demand|r and prepare for its follow-up |cRXP_FRIENDLY_Some Assembly Required|r.
    .accept 575 >> Accept Supply and Demand
    .target Drizzlik

step
    .goto Stranglethorn Vale,35.00,64.00
    >>Ride northeast out of Booty Bay toward the riverbanks and coastal inlets to hunt |cRXP_ENEMY_River Crocolisks|r until you have collected their pelts for |cRXP_FRIENDLY_Supply and Demand|r.
    >>|cRXP_WARN_Tip:|r Clear both sides of the river bend and loot every beast; skinners can double-dip leather profits along the way.
    .complete 575,1 >> Collect Large River Crocolisk Skins
    .target River Crocolisk

step
    .goto Stranglethorn Vale,28.30,77.60
    >>Return to |cRXP_FRIENDLY_Drizzlik|r in Booty Bay to hand in your River Crocolisk skins and immediately pick up |cRXP_FRIENDLY_Some Assembly Required|r.
    .turnin 575 >> Turn in Supply and Demand
    .accept 577 >> Accept Some Assembly Required
    .target Drizzlik

step
    .goto Stranglethorn Vale,32.00,41.00
    >>Head north up the western river basin in Stranglethorn Vale to hunt |cRXP_ENEMY_Snapjaw Crocolisks|r for Snapjaw Crocolisk Skins.
    >>|cRXP_WARN_Tip:|r Watch for roaming raptors and tigers along the banks while moving north between river spawns.
    .complete 577,1 >> Collect Snapjaw Crocolisk Skins
    .target Snapjaw Crocolisk

step
    .goto Stranglethorn Vale,28.30,77.60
    >>Return south to |cRXP_FRIENDLY_Drizzlik|r in Booty Bay and turn in |cRXP_FRIENDLY_Some Assembly Required|r to claim your |cRXP_LOOT_14-slot Journeyman's Backpack|r reward!
    .turnin 577 >> Turn in Some Assembly Required
    .target Drizzlik

-- ============================================================================
-- LEG 2: BLASTED LANDS & SWAMP OF SORROWS -> 16-SLOT DEMON HIDE SACK
-- ============================================================================

step
    .goto Stranglethorn Vale,27.50,77.80
    >>Walk over to the Booty Bay Flight Master (|cRXP_FRIENDLY_Gyll|r) and fly northeast to |cFFfa9602Nethergarde Keep|r in Blasted Lands.
    .fly Nethergarde Keep >> Fly to Nethergarde Keep
    .zoneskip Blasted Lands
    .zoneskip Swamp of Sorrows
    .target Gyll

step
    .goto Blasted Lands,67.00,19.40
    >>Head inside Nethergarde Keep and speak with |cRXP_FRIENDLY_Thadius Grimshade|r to start |cRXP_FRIENDLY_Fall From Grace|r.
    .accept 2784 >> Accept Fall From Grace
    .target Thadius Grimshade

step
    .goto Swamp of Sorrows,34.30,66.20
    >>Ride northwest out of Blasted Lands to the Swamp of Sorrows border and speak with the |cRXP_FRIENDLY_Fallen Hero of the Horde|r.
    >>Listen through his dialogue to finish |cRXP_FRIENDLY_Fall From Grace|r, then advance through |cRXP_FRIENDLY_The Disgraced One|r and |cRXP_FRIENDLY_The Missing Orders|r until you receive |cRXP_FRIENDLY_The Swamp Talker|r.
    .turnin 2784 >> Turn in Fall From Grace
    +Complete The Disgraced One and The Missing Orders dialogue steps, then accept The Swamp Talker
    .target Fallen Hero of the Horde

step
    .goto Swamp of Sorrows,65.00,78.00
    >>Ride southeast deep into Swamp of Sorrows toward the Lost One bog camp and defeat the |cRXP_ENEMY_Swamp Talker|r to loot the stolen orders.
    >>|cRXP_WARN_Tip:|r Pull the Lost One guards around the hut one at a time before engaging Swamp Talker to avoid getting overwhelmed by caster adds.
    +Defeat Swamp Talker and loot the Warchief's Orders
    .target Swamp Talker

step
    .goto Swamp of Sorrows,34.30,66.20
    >>Ride back west to the |cRXP_FRIENDLY_Fallen Hero of the Horde|r on the border and turn in |cRXP_FRIENDLY_The Swamp Talker|r to unlock your |cRXP_LOOT_16-slot Demon Hide Sack|r!
    +Turn in The Swamp Talker for the 16-slot Demon Hide Sack
    .target Fallen Hero of the Horde

-- ============================================================================
-- LEG 3: TANARIS (GADGETZAN) -> 14-SLOT TRAVELER'S KNAPSACK
-- ============================================================================

step
    .goto Blasted Lands,65.50,24.40
    >>Ride back into Nethergarde Keep, fly north to |cFFfa9602Menethil Harbor|r (or Booty Bay for the Ratchet boat), and cross to Kalimdor to reach |cFFfa9602Gadgetzan|r in Tanaris.
    .fly Menethil Harbor >> Fly to Menethil Harbor (or travel to Kalimdor -> Gadgetzan)
    .zoneskip Tanaris
    .target Alexandra Constantine

step
    .goto Tanaris,52.50,28.50
    >>Arrive in Gadgetzan and talk to |cRXP_FRIENDLY_Chief Engineer Bilgewhizzle|r in the center of town to grab |cRXP_FRIENDLY_Wastewander Justice|r and |cRXP_FRIENDLY_Water Pouch Bounty|r (plus |cRXP_FRIENDLY_Scarab Shells|r if available for bonus XP).
    .accept 1690 >> Accept Wastewander Justice
    .accept 1707 >> Accept Water Pouch Bounty
    .target Chief Engineer Bilgewhizzle

step
    .goto Tanaris,60.00,24.00,55,0
    .goto Tanaris,62.00,33.00,55,0
    .goto Tanaris,60.00,24.00
    >>Ride east from Gadgetzan to |cFFfa9602Noonshade Ruins|r (60.0, 24.0) and sweep south into |cFFfa9602Waterspring Field|r (62.0, 33.0).
    >>Clear |cRXP_ENEMY_Wastewander Bandits|r and |cRXP_ENEMY_Wastewander Thieves|r while collecting Wastewander Water Pouches until both objectives are complete.
    .complete 1690,1 >> Slay Wastewander Bandits
    .complete 1690,2 >> Slay Wastewander Thieves
    .complete 1707,1 >> Collect Wastewander Water Pouches

step
    .goto Tanaris,52.50,28.50
    >>Return west to |cRXP_FRIENDLY_Chief Engineer Bilgewhizzle|r in Gadgetzan and turn in both quests for the |cRXP_LOOT_14-slot Traveler's Knapsack|r (plus bonus XP from Scarab Shells).
    .turnin 1690 >> Turn in Wastewander Justice
    .turnin 1707 >> Turn in Water Pouch Bounty
    .target Chief Engineer Bilgewhizzle

-- ============================================================================
-- OPTIONAL EARLY ALT BONUS: WAILING CAVERNS -> 10-SLOT DEVIATE HIDE PACK
-- ============================================================================

step
    #optional
    .goto The Barrens,46.00,36.40
    >>|cRXP_WARN_Optional Alt Bonus:|r If you are gearing a low-level alt, head to the cavern above the |cFFfa9602Wailing Caverns|r entrance in The Barrens and complete |cRXP_FRIENDLY_Deviate Eradication|r inside the dungeon for an easy early |cRXP_LOOT_10-slot Deviate Hide Pack|r.
    +Optional: Complete Deviate Eradication in Wailing Caverns for the 10-slot Deviate Hide Pack
]], "Alliance")`;

const JOURNEYMAN_BAG_RUN_HORDE_LUA = String.raw`RXPGuides.RegisterGuide("ForeverRoutes", [[
#classic
#forever
<< Horde
#version 1
#group ForeverRoutes
#name 35-48 Horde 14-16 Slot Bag Route
#displayname 35-48 Horde 14-16 Slot Bag Route

-- ============================================================================
-- LEG 1: DUSTWALLOW MARSH (BRACKENWALL VILLAGE) -> 14-SLOT OGRE POCKET
-- ============================================================================

step
    .goto Dustwallow Marsh,36.20,31.40
    >>Fly into |cFFfa9602Brackenwall Village|r in Dustwallow Marsh and talk to |cRXP_FRIENDLY_Overlord Mok'Morokk|r to pick up |cRXP_FRIENDLY_The Brood of Onyxia|r / |cRXP_FRIENDLY_Army of the Black Dragon|r.
    +Accept The Brood of Onyxia / Army of the Black Dragon from Overlord Mok'Morokk
    .target Overlord Mok'Morokk

step
    .goto Dustwallow Marsh,37.10,33.10
    >>Walk a few yards southeast inside Brackenwall Village and speak with |cRXP_FRIENDLY_Draz'Zilb|r to pick up |cRXP_FRIENDLY_Identifying the Brood|r so both dragonkin chains stack in one clear.
    .accept 1169 >> Accept Identifying the Brood
    .target Draz'Zilb

step
    .goto Dustwallow Marsh,53.00,72.00
    >>Ride south into the |cFFfa9602Wyrmbog|r basin and clear |cRXP_ENEMY_Black Dragonspawn|r, Searing Whelps, and Firemane Scalebanes around the perimeter of Onyxia's Lair.
    >>|cRXP_WARN_Tip:|r Stay along the outer ridge so you do not pull high-level elite drakes while finishing both kill counts and egg/brood objectives.
    .complete 1169,1 >> Slay Searing Whelps and Dragonkin in Wyrmbog
    +Finish your Black Dragonspawn kill objectives in Wyrmbog

step
    .goto Dustwallow Marsh,36.20,31.40
    >>Return north to Brackenwall Village and turn in your completed Wyrmbog quests to |cRXP_FRIENDLY_Overlord Mok'Morokk|r (36.2, 31.4) and |cRXP_FRIENDLY_Draz'Zilb|r (37.1, 33.1) to earn the |cRXP_LOOT_14-slot Ogre Pocket|r!
    .turnin 1169 >> Turn in Identifying the Brood
    +Turn in the Wyrmbog chain at Overlord Mok'Morokk for the 14-slot Ogre Pocket
    .target Overlord Mok'Morokk

-- ============================================================================
-- LEG 2: FERALAS (CAMP MOJACHE) -> 14-SLOT THAWPELT SACK
-- ============================================================================

step
    .goto Dustwallow Marsh,35.60,31.90
    >>Visit the Brackenwall Village Flight Master (|cRXP_FRIENDLY_Shardi|r) and fly southwest to |cFFfa9602Camp Mojache|r in Feralas.
    .fly Camp Mojache >> Fly to Camp Mojache
    .zoneskip Feralas
    .target Shardi

step
    .goto Feralas,74.20,44.60
    >>Inside Camp Mojache, speak with |cRXP_FRIENDLY_Rok Orhan|r and nearby questgivers to pick up |cRXP_FRIENDLY_The Ogres of Feralas|r and |cRXP_FRIENDLY_Gordunni Cobalt|r.
    .accept 2975 >> Accept The Ogres of Feralas
    .accept 2987 >> Accept Gordunni Cobalt
    .target Rok Orhan

step
    .goto Feralas,75.00,35.00
    >>Ride straight north from Camp Mojache into |cFFfa9602Gordunni Outpost|r. Clear |cRXP_ENEMY_Gordunni Ogres|r and dig up glowing |cRXP_LOOT_Gordunni Cobalt|r dirt mounds using the provided spade.
    .complete 2975,1 >> Clear Gordunni Ogres at Gordunni Outpost
    .complete 2987,1 >> Collect Gordunni Cobalt

step
    .goto Feralas,75.20,28.80
    >>Push slightly farther north to the upper stone ruins and loot the |cRXP_LOOT_Gordunni Scroll|r on the ground to start the quick follow-up |cRXP_FRIENDLY_The Gordunni Scroll|r.
    +Loot the Gordunni Scroll and accept The Gordunni Scroll

step
    .goto Feralas,74.00,30.20
    >>Stay in the upper Gordunni ruins to advance into |cRXP_FRIENDLY_Dark Ceremony|r and defeat the |cRXP_ENEMY_Gordunni Warlord|r and his ritual mages.
    >>|cRXP_WARN_Tip:|r Interrupt the Ogre Mages' Frostbolts and Bloodlust casts while burning down the Warlord.
    +Defeat Gordunni Warlord for Dark Ceremony
    .target Gordunni Warlord

step
    .goto Feralas,74.20,44.60
    >>Ride south back to |cFFfa9602Camp Mojache|r and turn in the Gordunni chain to |cRXP_FRIENDLY_Rok Orhan|r to collect your |cRXP_LOOT_14-slot Thawpelt Sack|r!
    .turnin 2975 >> Turn in The Ogres of Feralas
    .turnin 2987 >> Turn in Gordunni Cobalt
    +Complete the Gordunni follow-up turn-ins for the 14-slot Thawpelt Sack
    .target Rok Orhan

-- ============================================================================
-- LEG 3: SWAMP OF SORROWS / BLASTED LANDS -> 16-SLOT DEMON HIDE SACK
-- ============================================================================

step
    .goto Feralas,75.40,44.40
    >>Fly from Camp Mojache back toward |cFFfa9602Orgrimmar|r, take the zeppelin to |cFFfa9602Grom'gol Base Camp|r (Stranglethorn Vale), and fly northeast to |cFFfa9602Stonard|r in Swamp of Sorrows.
    .fly Orgrimmar >> Travel to Swamp of Sorrows via Orgrimmar -> Grom'gol -> Stonard
    .zoneskip Swamp of Sorrows
    .zoneskip Blasted Lands
    .target Shyn

step
    .goto Swamp of Sorrows,34.30,66.20
    >>Ride southwest from Stonard to the Blasted Lands border and speak with the |cRXP_FRIENDLY_Fallen Hero of the Horde|r.
    >>Accept and listen through |cRXP_FRIENDLY_Fall From Grace|r, |cRXP_FRIENDLY_The Disgraced One|r, and |cRXP_FRIENDLY_The Missing Orders|r until he sends you out on |cRXP_FRIENDLY_The Swamp Talker|r.
    .accept 2784 >> Accept Fall From Grace
    +Complete the Fallen Hero dialogue chain and accept The Swamp Talker
    .target Fallen Hero of the Horde

step
    .goto Swamp of Sorrows,65.00,78.00
    >>Ride southeast across Swamp of Sorrows to the Lost One camp and kill the |cRXP_ENEMY_Swamp Talker|r to recover the stolen orders.
    >>|cRXP_WARN_Tip:|r Clear the surrounding Lost One mobs first so the Swamp Talker doesn't chain-pull extra casters.
    +Defeat Swamp Talker and loot the orders
    .target Swamp Talker

step
    .goto Swamp of Sorrows,34.30,66.20
    >>Return west to the |cRXP_FRIENDLY_Fallen Hero of the Horde|r and turn in |cRXP_FRIENDLY_The Swamp Talker|r to receive the |cRXP_LOOT_16-slot Demon Hide Sack|r!
    +Turn in The Swamp Talker for the 16-slot Demon Hide Sack
    .target Fallen Hero of the Horde

-- ============================================================================
-- LEG 4: TANARIS (GADGETZAN) -> 14-SLOT TRAVELER'S KNAPSACK
-- ============================================================================

step
    .goto Swamp of Sorrows,46.00,54.80
    >>Return to |cFFfa9602Stonard|r (or Hearthstone to Orgrimmar) and travel back to Kalimdor, then fly south to |cFFfa9602Gadgetzan|r in Tanaris.
    .fly Grom'gol >> Travel back to Kalimdor and fly to Gadgetzan (Tanaris)
    .zoneskip Tanaris
    .target Breyk

step
    .goto Tanaris,52.50,28.50
    >>Talk to |cRXP_FRIENDLY_Chief Engineer Bilgewhizzle|r in Gadgetzan to accept the neutral quests |cRXP_FRIENDLY_Wastewander Justice|r and |cRXP_FRIENDLY_Water Pouch Bounty|r.
    .accept 1690 >> Accept Wastewander Justice
    .accept 1707 >> Accept Water Pouch Bounty
    .target Chief Engineer Bilgewhizzle

step
    .goto Tanaris,60.00,24.00,55,0
    .goto Tanaris,62.00,33.00,55,0
    .goto Tanaris,60.00,24.00
    >>Ride east from Gadgetzan to the Wastewander camps at |cFFfa9602Noonshade Ruins|r (60.0, 24.0) and |cFFfa9602Waterspring Field|r (62.0, 33.0) to finish both kill counts and water pouches.
    .complete 1690,1 >> Slay Wastewander Bandits
    .complete 1690,2 >> Slay Wastewander Thieves
    .complete 1707,1 >> Collect Wastewander Water Pouches

step
    .goto Tanaris,52.50,28.50
    >>Return to |cRXP_FRIENDLY_Chief Engineer Bilgewhizzle|r in Gadgetzan and hand in both quests to pick up the |cRXP_LOOT_14-slot Traveler's Knapsack|r!
    .turnin 1690 >> Turn in Wastewander Justice
    .turnin 1707 >> Turn in Water Pouch Bounty
    .target Chief Engineer Bilgewhizzle
]], "Horde")`;

const ENDGAME_18_SLOT_BAGS_LUA = String.raw`RXPGuides.RegisterGuide("ForeverRoutes", [[
#classic
#forever
#version 1
#group ForeverRoutes
#name 58-60 Endgame 18-Slot Bag & Quiver Prep
#displayname 58-60 Endgame 18-Slot Bag & Quiver Prep

-- ============================================================================
-- PHASE 1: 18-SLOT ONYXIA HIDE BACKPACK (RAID DROP + CAPITAL TURN-IN)
-- ============================================================================

step
    .goto Dustwallow Marsh,52.60,76.80
    >>Enter |cFFfa9602Onyxia's Lair|r in southern Dustwallow Marsh (Wyrmbog) with your raid group and defeat |cRXP_ENEMY_Onyxia|r.
    >>Loot the |cRXP_LOOT_Head of Onyxia|r (100% drop, one per raid kill) and right-click it to start the capital city turn-in quest.
    >>|cRXP_WARN_Tip:|r Onyxia also drops the standalone |cRXP_LOOT_18-slot Onyxia Hide Backpack|r directly off her loot table — win either the backpack drop or the Head quest!
    +Loot Head of Onyxia (or Onyxia Hide Backpack) in Onyxia's Lair
    .target Onyxia

step
    << Alliance
    .goto Stormwind City,78.20,18.20
    >>Head to Stormwind Keep and deliver the |cRXP_LOOT_Head of Onyxia|r to |cRXP_FRIENDLY_Highlord Bolvar Fordragon|r to claim your guaranteed |cRXP_LOOT_18-slot Onyxia Hide Backpack|r (plus Dragonslayer world buff for the city!).
    +Turn in Victory for the Alliance at Highlord Bolvar Fordragon
    .target Highlord Bolvar Fordragon

step
    << Horde
    .goto Orgrimmar,51.40,83.20
    >>Head to the Valley of Strength near the front gates of Orgrimmar and deliver the |cRXP_LOOT_Head of Onyxia|r to |cRXP_FRIENDLY_Overlord Runthak|r for your guaranteed |cRXP_LOOT_18-slot Onyxia Hide Backpack|r (plus Warchief's / Dragonslayer celebration!).
    +Turn in Victory for the Horde at Overlord Runthak
    .target Overlord Runthak

-- ============================================================================
-- PHASE 2: 18-SLOT BOTTOMLESS BAG MATERIAL FARMING CIRCUIT
-- ============================================================================

step
    .goto Eastern Plaguelands,75.00,76.00
    >>Ride to |cFFfa9602Tyr's Hand|r in southeastern Eastern Plaguelands to farm Scarlet Crusade elites for raw gold, |cRXP_LOOT_Runecloth|r, and |cRXP_LOOT_Rugged Leather|r (via nearby beasts/plaguehounds).
    >>|cRXP_WARN_Craft Note:|r Bottomless Bag requires Tailoring mats (Mooncloth, Core Leather, Large Brilliant Shards, Essences, and Black Lotus) — you can either assemble the mats for an 18-slot craft or sell surplus mats to fund 16-slot |cRXP_LOOT_Mooncloth Bags|r.
    +Farm Runecloth & Rugged Leather around Tyr's Hand

step
    .goto Feralas,59.00,45.00
    >>Head to |cFFfa9602Dire Maul East|r in Feralas and run jump/boss clears with an Enchanter to disenchant blue boss drops into |cRXP_LOOT_Large Brilliant Shards|r (also watch for Rich Thorium Veins and herb nodes along the courtyard).
    +Farm Large Brilliant Shards in Dire Maul East

step
    .goto Silithus,28.00,34.00
    >>Travel to |cFFfa9602Silithus|r and farm elemental and Twilight's Hammer camps in the northwest for |cRXP_LOOT_Essence of Air|r, |cRXP_LOOT_Essence of Earth|r, and |cRXP_LOOT_Essence of Fire|r.
    +Farm Essences of Air, Fire & Earth in Silithus

step
    .goto Felwood,41.00,42.00
    >>Head north to |cFFfa9602Felwood|r and farm |cRXP_ENEMY_Toxic Horrors|r and water elementals around Irontree Woods / Bloodvenom Falls for |cRXP_LOOT_Essence of Water|r (plus |cRXP_LOOT_Core Leather|r & |cRXP_LOOT_Black Lotus|r for your tailor, or Warlock |cRXP_LOOT_Core Felcloth Bag|r prep).
    +Farm Essence of Water in Felwood & finalize Bottomless Bag / Core Felcloth Bag materials

-- ============================================================================
-- PHASE 3: 18-SLOT HUNTER QUIVER (ANCIENT SINEW WRAPPED LAMINA)
-- ============================================================================

step
    #optional
    .goto Azshara,56.00,81.00
    >>|cRXP_WARN_Hunter Quiver (Option A - World Boss):|r Join a raid for |cRXP_ENEMY_Azuregos|r in southern Azshara for a guaranteed |cRXP_LOOT_Mature Blue Dragon Sinew|r drop.
    +Optional (Hunters): Loot Mature Blue Dragon Sinew from Azuregos
    .target Azuregos

step
    #optional
    .goto Winterspring,55.00,51.00
    >>|cRXP_WARN_Hunter Quiver (Option B - Solo/Group Farm):|r Farm elite blue dragonkin inside |cFFfa9602Mazthoril|r in southern Winterspring until |cRXP_LOOT_Mature Blue Dragon Sinew|r drops.
    +Optional (Hunters): Farm Mature Blue Dragon Sinew in Mazthoril

step
    #optional
    .goto Feralas,47.20,45.60
    >>Once you have the |cRXP_LOOT_Mature Blue Dragon Sinew|r, travel to |cRXP_FRIENDLY_Vartrus the Ancient|r in central Feralas to turn it in for the |cRXP_LOOT_18-slot Ancient Sinew Wrapped Lamina|r (+15% Ranged Attack Speed quiver!).
    +Optional (Hunters): Deliver Mature Blue Dragon Sinew to Vartrus the Ancient
    .target Vartrus the Ancient

-- ============================================================================
-- PHASE 4: 16-SLOT PRE-RAID QUIVER / AMMO POUCH SHORTCUT (BRD)
-- ============================================================================

step
    #optional
    .goto Searing Gorge,35.00,84.00
    >>Enter Blackrock Mountain from Searing Gorge and head into |cFFfa9602Blackrock Depths (BRD)|r with a 5-man group.
    >>Fight through to the |cFFfa9602Grim Guzzler|r tavern and defeat |cRXP_ENEMY_Ribbly Screwspigot|r (after talking to him to trigger the bar brawl) for the |cRXP_LOOT_16-slot Ribbly's Quiver|r or |cRXP_LOOT_Ribbly's Bandolier|r.
    +Optional: Defeat Ribbly Screwspigot in BRD Grim Guzzler for Ribbly's Quiver / Bandolier
    .target Ribbly Screwspigot
]])`;

/**
 * Published ForeverRoutes guides.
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
        title: "Accept A Simple Request",
        description:
          "Accept A Simple Request (8233) from Lord Tony Romano in Old Town, Stormwind City (80.3, 68.6).",
        location: "Stormwind City",
        coordinates: "80.28, 68.57",
        npc: "Lord Tony Romano",
        tip: "Stock Flash Powder, Blinding Powder, Poisons, and Thieves' Tools before leaving.",
      },
      {
        id: "step-3-ravenholdt-manor",
        title: "Turn In A Simple Request & Accept Sealed Azure Bag",
        description:
          "Turn in A Simple Request (8233) and accept Sealed Azure Bag (8234) from Lord Jorach Ravenholdt at Ravenholdt Manor, Alterac Mountains (86.0, 78.9).",
        location: "Alterac Mountains",
        coordinates: "86.03, 78.88",
        npc: "Lord Jorach Ravenholdt",
      },
      {
        id: "step-7-sealed-azure-bag",
        title: "Pick Pocket Sealed Azure Bag",
        description:
          "Pick Pocket a Timbermaw Shaman for the Sealed Azure Bag (8234) at Ursolan, Azshara (43.8, 25.6).",
        location: "Azshara",
        coordinates: "43.77, 25.56",
        npc: "Timbermaw Shaman",
        tip: "Stealth + Pick Pocket only — do not kill to preserve Timbermaw Hold rep (use Vanish if resisted).",
      },
      {
        id: "step-8-xylem-encoded-fragments",
        title: "Turn In Sealed Azure Bag & Accept Encoded Fragments",
        description:
          "Turn in Sealed Azure Bag (8234) and accept Encoded Fragments (8235) from Archmage Xylem at Xylem's Tower, Azshara (29.7, 40.5).",
        location: "Azshara",
        coordinates: "29.71, 40.52",
        npc: "Archmage Xylem",
      },
      {
        id: "step-9-forest-oozes",
        title: "Collect 10 Encoded Fragments",
        description:
          "Pick Pocket and kill Forest Oozes to loot 10 Encoded Fragments (8235) at Legash Encampment, Azshara (73.4, 25.2).",
        location: "Azshara",
        coordinates: "73.40, 25.20",
        npc: "Forest Ooze",
        tip: "Pick Pocket every Ooze from Stealth before killing to double-dip fragments.",
      },
      {
        id: "step-10-xylem-azure-key",
        title: "Turn In Encoded Fragments & Accept The Azure Key",
        description:
          "Turn in Encoded Fragments (8235) and accept The Azure Key (8236) from Archmage Xylem at Xylem's Tower, Azshara (29.7, 40.5).",
        location: "Azshara",
        coordinates: "29.71, 40.52",
        npc: "Archmage Xylem",
      },
      {
        id: "step-14-sunken-temple-morphaz",
        title: "Kill Morphaz & Loot Azure Key",
        description:
          "Kill Morphaz and loot the Azure Key (8236) inside Sunken Temple, Swamp of Sorrows (70.5, 49.8).",
        location: "Swamp of Sorrows",
        coordinates: "70.54, 49.78",
        npc: "Morphaz",
      },
      {
        id: "step-16-ravenholdt-final-reward",
        title: "Turn In The Azure Key",
        description:
          "Turn in The Azure Key (8236) to Lord Jorach Ravenholdt at Ravenholdt Manor, Alterac Mountains (86.0, 78.9) for Whisperwalk Boots, Ebon Mask, or Duskbat Drape.",
        location: "Alterac Mountains",
        coordinates: "86.03, 78.88",
        npc: "Lord Jorach Ravenholdt",
      },
    ],
  },
  {
    slug: "journeyman-bag-run-alliance",
    title: "14–16 Slot Bag Route (Lvl 35–48)",
    description:
      "Efficient Alliance flight-path circuit unlocking three free 14–16 slot bags (Journeyman's Backpack, Demon Hide Sack, and Traveler's Knapsack, plus an optional Deviate Hide Pack alt bonus) while stacking overlapping zone quests.",
    category: "Bag Quests",
    faction: "Alliance",
    levelRange: "35–48",
    zones: [
      "Stranglethorn Vale",
      "Blasted Lands",
      "Swamp of Sorrows",
      "Tanaris",
      "The Barrens",
    ],
    classes: ["All"],
    estimatedTime: "~2.5 hours",
    updatedAt: "2026-12-03",
    luaFileName: "Journeyman_Bag_Run_Alliance.lua",
    quickFacts: {
      levelRange: "35–48",
      faction: "Alliance",
      startingNpc: "Drizzlik (Booty Bay)",
      location: "Stranglethorn Vale — Booty Bay (28.3, 77.6)",
      keyRewards: [
        "Journeyman's Backpack (14-Slot)",
        "Demon Hide Sack (16-Slot)",
        "Traveler's Knapsack (14-Slot)",
        "Deviate Hide Pack (10-Slot Alt Bonus)",
      ],
    },
    rawLua: JOURNEYMAN_BAG_RUN_ALLIANCE_LUA,
    steps: [
      {
        id: "all-1-drizzlik-pickup",
        title: "Accept Supply and Demand",
        description:
          "Accept Supply and Demand from Drizzlik in Booty Bay, Stranglethorn Vale (28.3, 77.6).",
        location: "Stranglethorn Vale",
        coordinates: "28.3, 77.6",
        npc: "Drizzlik",
      },
      {
        id: "all-2-river-crocolisks",
        title: "Kill River Crocolisks",
        description:
          "Kill River Crocolisks and loot Large River Crocolisk Skins along the riverbanks, Stranglethorn Vale (35.0, 64.0), then turn in to Drizzlik (28.3, 77.6) for Some Assembly Required.",
        location: "Stranglethorn Vale",
        coordinates: "35.0, 64.0",
        npc: "River Crocolisk",
      },
      {
        id: "all-3-snapjaw-crocolisks",
        title: "Kill Snapjaw Crocolisks",
        description:
          "Kill Snapjaw Crocolisks and loot Snapjaw Crocolisk Skins in the western river basin, Stranglethorn Vale (32.0, 41.0).",
        location: "Stranglethorn Vale",
        coordinates: "32.0, 41.0",
        npc: "Snapjaw Crocolisk",
      },
      {
        id: "all-4-journeymans-backpack",
        title: "Turn In Some Assembly Required",
        description:
          "Turn in Some Assembly Required to Drizzlik in Booty Bay, Stranglethorn Vale (28.3, 77.6) for the 14-slot Journeyman's Backpack.",
        location: "Stranglethorn Vale",
        coordinates: "28.3, 77.6",
        npc: "Drizzlik",
      },
      {
        id: "all-5-fall-from-grace",
        title: "Accept Fall From Grace",
        description:
          "Accept Fall From Grace from Thadius Grimshade at Nethergarde Keep, Blasted Lands (67.0, 19.4).",
        location: "Blasted Lands",
        coordinates: "67.0, 19.4",
        npc: "Thadius Grimshade",
      },
      {
        id: "all-6-fallen-hero-chain",
        title: "Complete Fallen Hero Chain",
        description:
          "Turn in Fall From Grace, complete The Disgraced One & The Missing Orders, and accept The Swamp Talker from Fallen Hero of the Horde at the border, Swamp of Sorrows (34.3, 66.2).",
        location: "Swamp of Sorrows",
        coordinates: "34.3, 66.2",
        npc: "Fallen Hero of the Horde",
      },
      {
        id: "all-7-swamp-talker",
        title: "Kill Swamp Talker",
        description:
          "Kill Swamp Talker and loot the Warchief's Orders at the Lost One camp, Swamp of Sorrows (65.0, 78.0).",
        location: "Swamp of Sorrows",
        coordinates: "65.0, 78.0",
        npc: "Swamp Talker",
      },
      {
        id: "all-8-demon-hide-sack",
        title: "Turn In The Swamp Talker",
        description:
          "Turn in The Swamp Talker to Fallen Hero of the Horde at the border, Swamp of Sorrows (34.3, 66.2) for the 16-slot Demon Hide Sack.",
        location: "Swamp of Sorrows",
        coordinates: "34.3, 66.2",
        npc: "Fallen Hero of the Horde",
      },
      {
        id: "all-9-gadgetzan-pickup",
        title: "Accept Wastewander Quests",
        description:
          "Accept Wastewander Justice and Water Pouch Bounty (plus Scarab Shells) from Chief Engineer Bilgewhizzle in Gadgetzan, Tanaris (52.5, 28.5).",
        location: "Tanaris",
        coordinates: "52.5, 28.5",
        npc: "Chief Engineer Bilgewhizzle",
      },
      {
        id: "all-10-noonshade-ruins",
        title: "Kill Wastewander Bandits at Noonshade Ruins",
        description:
          "Kill Wastewander Bandits and loot Wastewander Water Pouches at Noonshade Ruins, Tanaris (60.0, 24.0).",
        location: "Tanaris",
        coordinates: "60.0, 24.0",
        npc: "Wastewander Bandit",
      },
      {
        id: "all-11-waterspring-field",
        title: "Kill Wastewander Thieves at Waterspring Field",
        description:
          "Kill Wastewander Thieves and finish Wastewander Water Pouches at Waterspring Field, Tanaris (62.0, 33.0).",
        location: "Tanaris",
        coordinates: "62.0, 33.0",
        npc: "Wastewander Thief",
      },
      {
        id: "all-12-travelers-knapsack",
        title: "Turn In Wastewander Quests",
        description:
          "Turn in Wastewander Justice and Water Pouch Bounty to Chief Engineer Bilgewhizzle in Gadgetzan, Tanaris (52.5, 28.5) for the 14-slot Traveler's Knapsack.",
        location: "Tanaris",
        coordinates: "52.5, 28.5",
        npc: "Chief Engineer Bilgewhizzle",
      },
      {
        id: "all-13-wailing-caverns-alt",
        title: "(Optional Alt) Deviate Eradication",
        description:
          "Accept and clear Deviate Eradication inside Wailing Caverns, The Barrens (46.0, 36.4) for the 10-slot Deviate Hide Pack.",
        location: "The Barrens",
        coordinates: "46.0, 36.4",
      },
    ],
  },
  {
    slug: "journeyman-bag-run-horde",
    title: "14–16 Slot Bag Route (Lvl 35–48)",
    description:
      "Fast Horde flight-path circuit unlocking free 14–16 slot bags (Ogre Pocket, Thawpelt Sack, Demon Hide Sack, and Traveler's Knapsack) with zero wasted backtracking.",
    category: "Bag Quests",
    faction: "Horde",
    levelRange: "35–48",
    zones: [
      "Dustwallow Marsh",
      "Feralas",
      "Swamp of Sorrows",
      "Blasted Lands",
      "Tanaris",
    ],
    classes: ["All"],
    estimatedTime: "~2.5 hours",
    updatedAt: "2026-12-03",
    luaFileName: "Journeyman_Bag_Run_Horde.lua",
    quickFacts: {
      levelRange: "35–48",
      faction: "Horde",
      startingNpc: "Overlord Mok'Morokk & Draz'Zilb (Brackenwall Village)",
      location: "Dustwallow Marsh — Brackenwall Village (36.2, 31.4)",
      keyRewards: [
        "Ogre Pocket (14-Slot)",
        "Thawpelt Sack (14-Slot)",
        "Demon Hide Sack (16-Slot)",
        "Traveler's Knapsack (14-Slot)",
      ],
    },
    rawLua: JOURNEYMAN_BAG_RUN_HORDE_LUA,
    steps: [
      {
        id: "horde-1-mokmorokk-pickup",
        title: "Accept Black Dragonflight Chain",
        description:
          "Accept The Brood of Onyxia / Army of the Black Dragon from Overlord Mok'Morokk in Brackenwall Village, Dustwallow Marsh (36.2, 31.4).",
        location: "Dustwallow Marsh",
        coordinates: "36.2, 31.4",
        npc: "Overlord Mok'Morokk",
      },
      {
        id: "horde-2-drazzilb-pickup",
        title: "Accept Identifying the Brood",
        description:
          "Accept Identifying the Brood from Draz'Zilb in Brackenwall Village, Dustwallow Marsh (37.1, 33.1).",
        location: "Dustwallow Marsh",
        coordinates: "37.1, 33.1",
        npc: "Draz'Zilb",
      },
      {
        id: "horde-3-wyrmbog-clear",
        title: "Kill Black Dragonspawn in Wyrmbog",
        description:
          "Kill Black Dragonspawn and Searing Whelps around Wyrmbog, Dustwallow Marsh (53.0, 72.0).",
        location: "Dustwallow Marsh",
        coordinates: "53.0, 72.0",
        npc: "Black Dragonspawn",
      },
      {
        id: "horde-4-ogre-pocket",
        title: "Turn In Wyrmbog Quests",
        description:
          "Turn in your Wyrmbog quests to Overlord Mok'Morokk in Brackenwall Village, Dustwallow Marsh (36.2, 31.4) for the 14-slot Ogre Pocket.",
        location: "Dustwallow Marsh",
        coordinates: "36.2, 31.4",
        npc: "Overlord Mok'Morokk",
      },
      {
        id: "horde-5-camp-mojache-pickup",
        title: "Accept Gordunni Quests",
        description:
          "Accept The Ogres of Feralas and Gordunni Cobalt from Rok Orhan in Camp Mojache, Feralas (74.2, 44.6).",
        location: "Feralas",
        coordinates: "74.2, 44.6",
        npc: "Rok Orhan",
      },
      {
        id: "horde-6-gordunni-outpost",
        title: "Kill Gordunni Ogres & Loot Cobalt",
        description:
          "Kill Gordunni Ogres and dig Gordunni Cobalt at Gordunni Outpost, Feralas (75.0, 35.0).",
        location: "Feralas",
        coordinates: "75.0, 35.0",
        npc: "Gordunni Ogre",
      },
      {
        id: "horde-7-gordunni-scroll",
        title: "Loot The Gordunni Scroll",
        description:
          "Loot the Gordunni Scroll to accept The Gordunni Scroll at the upper ruins, Feralas (75.2, 28.8).",
        location: "Feralas",
        coordinates: "75.2, 28.8",
      },
      {
        id: "horde-8-dark-ceremony",
        title: "Kill Gordunni Warlord",
        description:
          "Kill Gordunni Warlord for Dark Ceremony at the upper Gordunni ruins, Feralas (74.0, 30.2).",
        location: "Feralas",
        coordinates: "74.0, 30.2",
        npc: "Gordunni Warlord",
      },
      {
        id: "horde-9-thawpelt-sack",
        title: "Turn In Gordunni Chain",
        description:
          "Turn in the Gordunni chain to Rok Orhan in Camp Mojache, Feralas (74.2, 44.6) for the 14-slot Thawpelt Sack.",
        location: "Feralas",
        coordinates: "74.2, 44.6",
        npc: "Rok Orhan",
      },
      {
        id: "horde-10-fallen-hero-chain",
        title: "Complete Fallen Hero Chain",
        description:
          "Accept Fall From Grace, complete The Disgraced One & The Missing Orders, and accept The Swamp Talker from Fallen Hero of the Horde at the border, Swamp of Sorrows (34.3, 66.2).",
        location: "Swamp of Sorrows",
        coordinates: "34.3, 66.2",
        npc: "Fallen Hero of the Horde",
      },
      {
        id: "horde-11-swamp-talker",
        title: "Kill Swamp Talker",
        description:
          "Kill Swamp Talker and loot the Warchief's Orders at the Lost One camp, Swamp of Sorrows (65.0, 78.0).",
        location: "Swamp of Sorrows",
        coordinates: "65.0, 78.0",
        npc: "Swamp Talker",
      },
      {
        id: "horde-12-demon-hide-sack",
        title: "Turn In The Swamp Talker",
        description:
          "Turn in The Swamp Talker to Fallen Hero of the Horde at the border, Swamp of Sorrows (34.3, 66.2) for the 16-slot Demon Hide Sack.",
        location: "Swamp of Sorrows",
        coordinates: "34.3, 66.2",
        npc: "Fallen Hero of the Horde",
      },
      {
        id: "horde-13-gadgetzan-pickup",
        title: "Accept Wastewander Quests",
        description:
          "Accept Wastewander Justice and Water Pouch Bounty from Chief Engineer Bilgewhizzle in Gadgetzan, Tanaris (52.5, 28.5).",
        location: "Tanaris",
        coordinates: "52.5, 28.5",
        npc: "Chief Engineer Bilgewhizzle",
      },
      {
        id: "horde-14-wastewander-camps",
        title: "Kill Wastewander Bandits",
        description:
          "Kill Wastewander Bandits & Thieves and loot Water Pouches at Noonshade Ruins, Tanaris (60.0, 24.0).",
        location: "Tanaris",
        coordinates: "60.0, 24.0",
        npc: "Wastewander Bandit",
      },
      {
        id: "horde-15-travelers-knapsack",
        title: "Turn In Wastewander Quests",
        description:
          "Turn in Wastewander Justice and Water Pouch Bounty to Chief Engineer Bilgewhizzle in Gadgetzan, Tanaris (52.5, 28.5) for the 14-slot Traveler's Knapsack.",
        location: "Tanaris",
        coordinates: "52.5, 28.5",
        npc: "Chief Engineer Bilgewhizzle",
      },
    ],
  },
  {
    slug: "endgame-18-slot-bags",
    title: "Endgame 18-Slot Bag & Quiver Prep (Lvl 58–60)",
    description:
      "Complete endgame checklist and farming route for 18-slot bags (Onyxia Hide Backpack, Bottomless Bag) and 16–18 slot class pouches & quivers (Ancient Sinew Wrapped Lamina, Ribbly's Quiver, and Core Felcloth Bag prep).",
    category: "Bag Quests",
    faction: "Both",
    levelRange: "58–60",
    zones: [
      "Dustwallow Marsh",
      "Stormwind City",
      "Orgrimmar",
      "Eastern Plaguelands",
      "Feralas",
      "Silithus",
      "Felwood",
      "Azshara",
      "Winterspring",
      "Searing Gorge",
    ],
    classes: ["All", "Hunter", "Warlock"],
    estimatedTime: "~3 hours + Raid Drop",
    updatedAt: "2026-12-03",
    luaFileName: "Endgame_18_Slot_Bags.lua",
    quickFacts: {
      levelRange: "58–60",
      faction: "Both",
      startingNpc: "Onyxia's Lair / Bolvar Fordragon / Overlord Runthak",
      location: "Dustwallow Marsh — Onyxia's Lair (52.6, 76.8)",
      keyRewards: [
        "Onyxia Hide Backpack (18-Slot)",
        "Bottomless Bag (18-Slot Tailoring Prep)",
        "Ancient Sinew Wrapped Lamina (18-Slot +15% Quiver)",
        "Ribbly's Quiver / Bandolier (16-Slot)",
        "Core Felcloth Bag (28-Slot Warlock Prep)",
      ],
    },
    rawLua: ENDGAME_18_SLOT_BAGS_LUA,
    steps: [
      {
        id: "end-1-onyxia-lair",
        title: "Kill Onyxia & Loot Head of Onyxia",
        description:
          "Kill Onyxia and loot Head of Onyxia (or the 18-slot Onyxia Hide Backpack) in Onyxia's Lair, Dustwallow Marsh (52.6, 76.8).",
        location: "Dustwallow Marsh",
        coordinates: "52.6, 76.8",
        npc: "Onyxia",
      },
      {
        id: "end-2-onyxia-turnin-alliance",
        title: "(Alliance) Turn In Head of Onyxia",
        description:
          "Turn in Head of Onyxia to Highlord Bolvar Fordragon in Stormwind Keep, Stormwind City (78.2, 18.2) for the 18-slot Onyxia Hide Backpack.",
        location: "Stormwind City",
        coordinates: "78.2, 18.2",
        npc: "Highlord Bolvar Fordragon",
      },
      {
        id: "end-3-onyxia-turnin-horde",
        title: "(Horde) Turn In Head of Onyxia",
        description:
          "Turn in Head of Onyxia to Overlord Runthak in Valley of Strength, Orgrimmar (51.4, 83.2) for the 18-slot Onyxia Hide Backpack.",
        location: "Orgrimmar",
        coordinates: "51.4, 83.2",
        npc: "Overlord Runthak",
      },
      {
        id: "end-4-tyrs-hand-cloth-leather",
        title: "Farm Runecloth & Rugged Leather",
        description:
          "Kill Scarlet elites and beasts for Runecloth & Rugged Leather at Tyr's Hand, Eastern Plaguelands (75.0, 76.0).",
        location: "Eastern Plaguelands",
        coordinates: "75.0, 76.0",
      },
      {
        id: "end-5-dme-shards",
        title: "Farm Large Brilliant Shards",
        description:
          "Kill bosses and disenchant drops for Large Brilliant Shards in Dire Maul East, Feralas (59.0, 45.0).",
        location: "Feralas",
        coordinates: "59.0, 45.0",
      },
      {
        id: "end-6-silithus-essences",
        title: "Farm Essence of Air, Fire & Earth",
        description:
          "Kill Twilight & elemental mobs for Essence of Air, Fire, and Earth at the Twilight camps, Silithus (28.0, 34.0).",
        location: "Silithus",
        coordinates: "28.0, 34.0",
      },
      {
        id: "end-7-felwood-essence-water",
        title: "Farm Essence of Water",
        description:
          "Kill Toxic Horrors for Essence of Water at Irontree Woods, Felwood (41.0, 42.0) to combine with Black Lotus & Core Leather for Bottomless Bag / Core Felcloth Bag.",
        location: "Felwood",
        coordinates: "41.0, 42.0",
      },
      {
        id: "end-8-azuregos-sinew",
        title: "(Hunters) Loot Sinew from Azuregos",
        description:
          "Kill Azuregos and loot Mature Blue Dragon Sinew in southern Azshara (56.0, 81.0).",
        location: "Azshara",
        coordinates: "56.0, 81.0",
        npc: "Azuregos",
      },
      {
        id: "end-9-mazthoril-sinew",
        title: "(Hunters) Farm Sinew in Mazthoril",
        description:
          "Kill elite blue dragonkin to loot Mature Blue Dragon Sinew inside Mazthoril, Winterspring (55.0, 51.0).",
        location: "Winterspring",
        coordinates: "55.0, 51.0",
      },
      {
        id: "end-10-vartrus-quiver",
        title: "(Hunters) Turn In Mature Blue Dragon Sinew",
        description:
          "Turn in Mature Blue Dragon Sinew to Vartrus the Ancient in Feralas (47.2, 45.6) for the 18-slot Ancient Sinew Wrapped Lamina.",
        location: "Feralas",
        coordinates: "47.2, 45.6",
        npc: "Vartrus the Ancient",
      },
      {
        id: "end-11-brd-ribbly-shortcut",
        title: "(Pre-Raid) Kill Ribbly Screwspigot",
        description:
          "Kill Ribbly Screwspigot in BRD Grim Guzzler via Blackrock Mountain, Searing Gorge (35.0, 84.0) for 16-slot Ribbly's Quiver or Ribbly's Bandolier.",
        location: "Searing Gorge",
        coordinates: "35.0, 84.0",
        npc: "Ribbly Screwspigot",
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
