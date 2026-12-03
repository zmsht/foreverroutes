import type { RawGuide } from "../../types/guide.ts";
import { bagGuides } from "./bags.ts";
import { classQuestGuides } from "./classQuests.ts";
import { customDungeonGuides } from "./customDungeons.ts";
import { levelingGuides } from "./leveling.ts";
import { preBisAttunementGuides } from "./preBisAttunements.ts";
import { professionGuides } from "./professions.ts";
import { reputationPvpGuides } from "./reputationsPvp.ts";

export const allRawGuides: RawGuide[] = [
  ...classQuestGuides,
  ...bagGuides,
  ...customDungeonGuides,
  ...levelingGuides,
  ...preBisAttunementGuides,
  ...professionGuides,
  ...reputationPvpGuides,
].sort((a, b) => a.order - b.order);
