# ForeverRoutes Guide Rulebook (WoW: Forever — Patch 1.60.1 / Interface 16001)

Every guide on ForeverRoutes is authored **once** as structured `RawGuide` data under `src/data/raw/*.ts` and compiled by `scripts/build-guides.ts` (`npm run build-guides`) into **two outputs only**:

1. **Website Checklist** (`src/data/generatedGuides.ts`)
2. **In-Game Addon `.zip`** (`public/addons/[slug].zip` — RXPGuides Lua + `.toc`)

> TomTom (`/way`) is **not** used on ForeverRoutes. Never generate or reference TomTom waypoints in guides, UI, or build scripts.

---

## Rule 1 — Website Checklist

Every non-`rxpOnly` step rendered on `/guides/[slug]` must follow these standards:

1. **One-line, action-first format (no travel filler):**
   - Flight paths, boat crossings, and zeppelin rides belong in Lua (`rxpOnly: true`), **never** on the Website checklist.
   - Follow the deterministic sentence templates:
     - `Accept [Quest] from [NPC] in [Subzone], [Zone] (X, Y)`
     - `Turn in [Quest] to [NPC] in [Subzone], [Zone] (X, Y)`
     - `Turn in [Quest A] & Accept [Quest B] at [NPC] in [Subzone], [Zone] (X, Y)`
     - `Kill / Loot / Farm / Clear [Target/Item] in [Subzone], [Zone] (X, Y)`
     - `Talk to [NPC] — [Instruction] in [Subzone], [Zone] (X, Y)`
   - Never duplicate verbs (`Kill Clear`) or target names (`from X from X`).
2. **Exact exterior coordinates on every visible step:**
   - Every visible step must end with `(X, Y)` within `0–100` in a registered zone.
   - For dungeon or raid interior steps, point `(X, Y)` to the **instance entrance** and state the wing/boss/route clearly in `name` and `tip`.
3. **Zero player surprises (upfront requirements):**
   - Put key prerequisites, gold/reagent costs, keys, and group/raid size in `quickFacts` or in Step 1's `tip`.
   - When an NPC patrols (e.g., Rexxar) or sits inside a cave/building/upper floor, note it explicitly in `tip`.
4. **Clear faction separation on shared (`Both`) guides:**
   - Tag any faction-specific step inside a `"Both"` guide with `factionOnly: "Alliance"` or `factionOnly: "Horde"`.
   - Never attach a conflicting `factionOnly` tag inside a single-faction guide.
5. **Clean ForeverRoutes branding:**
   - Never mention "RestedXP" or "RXP" in guide titles, descriptions, headings, or UI copy (only inside technical `.toc` / install instructions where `RXPGuides` is the required base dependency).

---

## Rule 2 — Lua / RXPGuides Addon (`public/addons/[slug].zip`)

Every `.zip` archive built by `scripts/build-guides.ts` must load cleanly in WoW: Forever (`1.60.1`) with zero Lua errors and zero soft-locks:

1. **Exact package & `.toc` format:**
   - Folder inside `.zip`: `ForeverRoutes_[Slug]/` (never double-nested).
   - Files: `ForeverRoutes_[Slug].toc` and `ForeverRoutes_[Slug].lua`.
   - `.toc` must declare `## Interface: 16001` and `## Dependencies: RXPGuides`.
   - Both `.toc` and `.lua` must be **100% pure ASCII** (no em-dashes, smart quotes, or Unicode arrows).
2. **Guide header & faction scoping:**
   - Header includes `#classic`, `#forever`, `#version 1`, `#group ForeverRoutes`, `#name`, `#displayname`.
   - Single-faction guides include `<< Alliance` or `<< Horde` and closing `]], "Alliance")` / `]], "Horde")`.
   - Shared (`Both`) guides omit the top-level faction lock and use per-step `<< Alliance` / `<< Horde` tags on faction branches.
3. **Zone safety (synced to WoW: Forever RXP DB):**
   - `.goto [Zone],[X.XX],[Y.YY]` may only reference zones registered in `RXPGuides/DB/forever/db.lua` (`RXP_SUPPORTED_ZONES`).
   - Custom zones not yet registered in RXP's map DB (e.g., `Riverglades`) must **never** emit `.goto`; the builder emits a safe `>>|cRXP_WARN_Custom Zone Location:|r` line instead so RXP never throws a parser error.
4. **Strict `questId` rule (no guessed IDs, no soft-locks):**
   - Only set numeric `questId` when the ID is verified for that exact quest and valid for every player allowed to run the step.
   - **Omit `questId`** for:
     - Unverified WoW: Forever custom quests
     - Class-specific quest chains inside a multi-class guide (e.g., Tier 0.5)
     - Faction-specific quest IDs on a shared step without `factionOnly`
     - Summary/grouping steps covering multiple quests
   - When `questId` is set on `Kill`, `Loot`, `Pick Pocket`, `Farm`, `Clear`, or `Complete`, `completeObjective` (numeric index) is **mandatory** so `.complete <id>,<obj>` tracks properly.
   - `collectItemId` requires both `questId` and `completeObjective`.
   - `alsoAcceptQuestId` requires `alsoAcceptName`.
   - Never `.complete` or `.turnin` a `questId` earlier in a guide than the step that `.accept`s it.
   - Never skip intermediate handoff quests in a chain — include every turn-in → accept link so auto-advancement never stalls.
5. **Travel & continent bridges (Lua-only):**
   - Explicit flight/boat steps must set `rxpOnly: true` and use exact WoW: Forever flight node names in `flyTo`.
   - Cross-continent transitions (Eastern Kingdoms ↔ Kalimdor) automatically inject faction-aware boat/zeppelin bridges with `.zoneskip` so Hearthstones and Mage portals skip travel steps cleanly.
6. **Every Lua step must be completable:**
   - Every `step` block must contain a valid `.goto` (or `Custom Zone Location:` note) AND at least one completion directive (`.accept`, `.turnin`, `.complete`, `.fly`, `.zone`, or manual `+` checkbox).
   - Dungeon interior steps must include clear text instructions (`>>` + `tip`) because Classic instances have no directional arrow.

---

## Build & Verification Gate

After adding or editing any guide in `src/data/raw/`:

1. Run `npm run build-guides` — enforces all automated Rule 1 and Rule 2 validators and rebuilds `src/data/generatedGuides.ts` + all `public/addons/*.zip` archives.
2. Run `npm run typecheck` — confirms zero TypeScript errors.
3. Run `npm run build` — confirms all static pages compile cleanly.
