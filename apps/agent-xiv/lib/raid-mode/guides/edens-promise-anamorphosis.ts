import type { EncounterGuide } from "../types";

/** Sparse reaction-first guide for E11N, not Eden's Promise: Anamorphosis (Savage). */
export const EDENS_PROMISE_ANAMORPHOSIS_GUIDE = {
  schemaVersion: 3,
  id: "edens-promise-anamorphosis-en-generated-1",
  dutyId: "cfc:751",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
  },
  sections: [
    {
      id: "fatebreaker",
      order: 10,
      kind: "boss",
      name: "Fatebreaker",
      bossNameId: 9707,
      watch: {
        enterWhen: [{ type: "target", names: ["Fatebreaker"], nameIds: [9707] }],
      },
      cards: [
        {
          id: "burnt-strike-read-element",
          type: "lead",
          placement: "lead",
          mechanicName: "Burnt Strike",
          command: "Fire: stay close · Lightning: stand well back",
          see: "A line cleaves the arena while Fatebreaker glows red or blue",
          detail:
            "Red fire adds a knockback after the line, so start near its edge to stay on-platform. Blue lightning makes the follow-up blast wider, so begin farther from the line. Later, yellow light leaves an AoE under every player: move out and spread.",
          cues: ["knockback", "lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "gamepur", "primagames"],
          },
        },
        {
          id: "bound-of-faith-element",
          type: "mechanic",
          placement: "support",
          mechanicName: "Bound of Faith",
          command: "Fire: stack on the tethered player · Lightning: heal them hard",
          see: "Fatebreaker tethers to one player while glowing red or blue",
          detail:
            "The fire version is shared damage on the tethered player. The lightning version leaves that player with a heavy damage-over-time effect, so healers should prioritize them until it ends.",
          cues: ["stack"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "gamepur", "hungrychad"],
          },
        },
        {
          id: "turn-of-the-heavens-match-color",
          type: "mechanic",
          placement: "support",
          mechanicName: "Turn of the Heavens",
          command: "Stand between halos; give matching-color halos extra room",
          see: "Nine red and blue halos appear as Fatebreaker channels an element",
          detail:
            "Every halo is hazardous, but halos matching his current fire or lightning aura expand into an additional AoE. Use the space between the opposite-color halos without standing beneath one.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["hungrychad", "primagames"],
          },
        },
        {
          id: "powder-mark-separate-after-hit",
          type: "mechanic",
          placement: "support",
          mechanicName: "Powder Mark",
          command: "Mitigate the hit, then take the delayed circle away",
          see: "The tank takes a heavy hit and gains a timed debuff",
          detail:
            "The debuff ends in a large AoE around the tank. The off-tank can take the boss after the first hit while the marked tank separates for the delayed blast.",
          cues: ["tankbuster"],
          roleNotes: {
            tank: "Use mitigation; the marked tank leaves the group for the delayed AoE.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "gamepur"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "consolegameswiki",
      title: "Eden's Promise: Anamorphosis",
      url: "https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Promise%3A_Anamorphosis",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamepur",
      title: "How to beat Eden's Promise: Anamorphosis (Normal)",
      url: "https://www.gamepur.com/guides/how-to-beat-edens-promise-anamorphosis-normal-in-final-fantasy-xiv",
      kind: "article",
      author: "Chanel Ferguson",
      revision: "2020-12-15",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "primagames",
      title: "Final Fantasy XIV: Shadowbringers — Eden's Promise: Anamorphosis guide",
      url: "https://primagames.com/gaming/final-fantasy-xiv-edens-promise-anamorphosis-guide",
      kind: "article",
      author: "Tim McDonald",
      revision: "2020-12-14",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "hungrychad",
      title: "Eden's Promise: Anamorphosis (Normal) E11 Guide",
      url: "https://www.hungrychad.com/2020/12/final-fantasy-xiv-edens-promise-anamorphosis-e11-guide.html",
      kind: "community",
      author: "Chad",
      revision: "2020-12-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: CFC 751, BNpcName, and Action sheets",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
