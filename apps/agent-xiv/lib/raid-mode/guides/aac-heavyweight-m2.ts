import type { EncounterGuide } from "../types";

/** Covers The Xtremes (normal mode). */
export const AAC_HEAVYWEIGHT_M2_GUIDE = {
  schemaVersion: 3,
  id: "aac-heavyweight-m2-en-generated-1",
  dutyId: "cfc:1070",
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
      id: "the-xtremes",
      order: 10,
      kind: "boss",
      name: "the Xtremes",
      bossNameId: 14470,
      watch: {
        enterWhen: [{ type: "target", names: ["the Xtremes"], nameIds: [14470] }],
      },
      cards: [
        {
          id: "firesnaking-watersnaking-colored-cones",
          type: "lead",
          placement: "lead",
          mechanicName: "Firesnaking / Watersnaking",
          command: "Go to your color's boss; bait your cone outward.",
          see: "Red or blue tethers and matching Firesnaking or Watersnaking",
          detail:
            "Red players resolve at Red Hot and blue players at Deep Blue. Keep each resulting cone on the outer edge: fire leaves a puddle, and water striking fire makes a larger exploding orb.",
          cues: ["cleave", "sequence"],
          castActionIds: [46462, 46463],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "bossmod"],
          },
        },
        {
          id: "sickest-take-off-wave-lane",
          type: "mechanic",
          placement: "support",
          mechanicName: "Sickest Take-off",
          command: "Take a side lane; avoid the wave and middle line.",
          see: "Deep Blue rides a giant wave from an arena edge",
          detail:
            "The wave knocks back from its origin while Deep Blue cuts through the middle. Later repetitions can add a side cleave, so also read where he is positioned before committing.",
          cues: ["knockback", "lane"],
          castActionIds: [46482, 46483],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "bossmod"],
          },
        },
        {
          id: "deep-varial-arrow-safe-edge",
          type: "mechanic",
          placement: "support",
          mechanicName: "Deep Varial",
          command: "Move to the edge marked by the arrow.",
          see: "An arrow under Deep Blue points toward an arena edge",
          detail:
            "Deep Blue surfs to that edge and fires a wide cone back toward the arena. The indicated edge is the escape side; do not linger in the cone's center path.",
          cues: ["cleave"],
          castActionIds: [47247, 46488],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "bossmod"],
          },
        },
        {
          id: "xtreme-spectacular-proximity-line",
          type: "mechanic",
          placement: "support",
          mechanicName: "Xtreme Spectacular",
          command: "Move to the far edge away from the glowing line.",
          see: "A glowing, pulsing line forms through the arena",
          detail:
            "The center line is a proximity hit before several raidwide pulses. Maximize distance from it, then heal and mitigate the following damage.",
          cues: ["proximity", "raidwide"],
          castActionIds: [46497, 46498, 46499],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "icy-veins",
      title: "AAC Heavyweight M2 Normal Raid Guide",
      url: "https://www.icy-veins.com/ffxiv/aac-heavyweight-m2-normal-raid-guide",
      kind: "article",
      author: "Lyra",
      revision: "Updated 2025-12-19",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "console-games-wiki",
      title: "AAC Heavyweight M2",
      url: "https://ffxiv.consolegameswiki.com/wiki/AAC_Heavyweight_M2",
      kind: "wiki",
      revision: "Edited 2026-07-17",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod RM10TheXtremes normal CFC module",
      url: "https://github.com/awgil/ffxiv_bossmod/blob/master/BossMod/Modules/Dawntrail/Raid/RM10TheXtremes.cs",
      kind: "code",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
