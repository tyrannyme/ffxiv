import type { EncounterGuide } from "../types";

/**
 * Covers the level 20 story trial. The high-consequence Infernal Nail target swap leads;
 * positional detail deliberately stays sparse.
 */
export const THE_BOWL_OF_EMBERS_GUIDE = {
  schemaVersion: 3,
  id: "the-bowl-of-embers-en-generated-1",
  dutyId: "cfc:56",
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
      id: "ifrit",
      order: 10,
      kind: "boss",
      name: "Ifrit",
      bossNameId: 1185,
      watch: {
        enterWhen: [{ type: "target", names: ["Ifrit"], nameIds: [1185] }],
      },
      cards: [
        {
          id: "infernal-nail-target-swap",
          type: "lead",
          placement: "lead",
          mechanicName: "Infernal Nail",
          command: "Target the Nail. Kill it before Hellfire.",
          see: "An Infernal Nail appears when Ifrit reaches about half health",
          detail:
            "Everyone swaps immediately. A Nail left alive turns Hellfire into a party wipe; destroying it first leaves survivable party-wide damage.",
          cues: ["adds", "raidwide"],
          castActionIds: [458],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "ground-fire-leave-markers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Eruption / Radiant Plume",
          command: "Step out of every ground-fire marker.",
          see: "Fiery cracks under a player or large red fire markers on the floor",
          detail:
            "Eruption marks a player; Radiant Plume later marks either the center or arena edge. Keep moving to clear floor instead of trying to identify the pattern from position alone.",
          cues: ["spread"],
          castActionIds: [455, 456, 733, 734],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Bowl of Embers",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Bowl_of_Embers",
      kind: "wiki",
      revision: "oldid 1439245",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Bowl of Embers — Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-bowl-of-embers",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Bowl of Embers",
      url: "https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Trial/T01IfritN/T01IfritN.cs",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV datamining: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
