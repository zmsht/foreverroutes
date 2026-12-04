import type { RawGuide } from "../../types/guide.ts";
import { bagGuides } from "./bags.ts";
import { classQuestGuides } from "./classQuests.ts";
import { classUnlockGuides } from "./classUnlocks.ts";
import { classWeaponMountGuides } from "./classWeaponsMounts.ts";
import { customDungeonGuides } from "./customDungeons.ts";
import { levelingGuides } from "./leveling.ts";
import { preBisAttunementGuides } from "./preBisAttunements.ts";
import { professionGuides } from "./professions.ts";
import { reputationPvpGuides } from "./reputationsPvp.ts";
import { sunkenTempleClassGuides } from "./sunkenTempleChains.ts";

export const allRawGuides: RawGuide[] = [
  ...classQuestGuides,
  ...classUnlockGuides,
  ...classWeaponMountGuides,
  ...sunkenTempleClassGuides,
  ...bagGuides,
  ...customDungeonGuides,
  ...levelingGuides,
  ...preBisAttunementGuides,
  ...professionGuides,
  ...reputationPvpGuides,
].sort((a, b) => a.order - b.order);
