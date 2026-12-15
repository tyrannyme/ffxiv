import type { EncounterGuide } from "../types";

/**
 * Covers the level 63 story trial. The sword intermission has several targets but remains one
 * Susano encounter, so it is not a sequence.
 */
export const THE_POOL_OF_TRIBUTE_GUIDE = {
  schemaVersion: 3,
  id: "the-pool-of-tribute-en-generated-1",
  dutyId: "cfc:243",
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
      id: "susano",
      order: 10,
      kind: "boss",
      name: "Susano",
      bossNameId: 6221,
      watch: {
        enterWhen: [{ type: "target", names: ["Susano"], nameIds: [6221] }],
      },
      cards: [
        {
          id: "clashing-break-the-sword",
          type: "lead",
          placement: "lead",
          mechanicName: "Clashing → Ame-no-Murakumo",
          command: "Tank take the crystal; everyone burn the sword.",
          see: "A flower-shaped crystal appears as Susano takes the giant sword",
          detail:
            "The tank who claims the crystal enters Clashing and must keep the active-time input going while taking damage. Kill Ame-no-Murakumo before its cast finishes; a failed clash or a living sword wipes the party.",
          cues: ["adds", "sequence"],
          roleNotes: {
            tank: "Claim the crystal, keep the active-time input going, and use mitigation.",
            healer: "Keep the Clashing tank alive while the party burns the sword.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "pocket-guide"],
          },
        },
        {
          id: "brightstorm-safe-lane-and-stack",
          type: "mechanic",
          placement: "support",
          mechanicName: "Yata No Kagami → Brightstorm",
          command: "Use the knockback lane, then stack on its target.",
          see: "A player is marked after “The seas part for we alone!”",
          detail:
            "The marked player's knockback path leaves the narrow safe lane for the following platform-wide hit. Immediately afterward, stack on that same player to share Brightstorm. Do not linger in the lightning puddles left by Rasen Kaikyo.",
          cues: ["knockback", "stack"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "pocket-guide"],
          },
        },
        {
          id: "shock-orbs-and-blade-line",
          type: "mechanic",
          placement: "support",
          mechanicName: "Sheer Force → Blade",
          command: "Off-tank pop the orbs; avoid the center line.",
          see: "Purple orbs spawn around the edge during the sword clash",
          detail:
            "The off-tank runs into Shock Orbs before they reach the group while everyone else keeps damaging the sword. When the clash ends, leave the large red line through the platform; it kills players standing in it.",
          cues: ["adds", "lane"],
          roleNotes: {
            tank: "The free tank intercepts Shock Orbs; do not let them reach the party.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "pocket-guide"],
          },
        },
        {
          id: "ama-no-iwato-free-prisoner",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ama-no-iwato → the Sealed Gate",
          command: "Find the marked prison and break it fast.",
          see: "A chained stone traps a player, then shuffles with two decoys",
          detail:
            "Only the prison that held the player needs damage. Keep it targeted through the shuffle (it is the bottom-most target in the enemy list); the trapped player dies if the Sealed Gate finishes.",
          cues: ["adds"],
          castActionIds: [8229],
          castBar: {
            abilityName: "the Sealed Gate",
            sourceIds: ["consolegameswiki", "pocket-guide", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "pocket-guide", "game-data"],
          },
        },
        {
          id: "stormsplitter-mitigate-line",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Stormsplitter",
          command: "Mitigate it and keep the line off the party.",
          see: "Susano casts Stormsplitter in the final phase",
          detail:
            "Stormsplitter is a high-damage line tankbuster. The active tank uses mitigation and faces Susano away; healers prepare to restore that tank.",
          cues: ["tankbuster", "lane"],
          castActionIds: [8227],
          castBar: {
            abilityName: "Stormsplitter",
            sourceIds: ["pocket-guide", "game-data"],
          },
          roleNotes: {
            tank: "Use a cooldown and aim the line away from the party.",
            healer: "Pre-plan single-target recovery for the active tank.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "pocket-guide", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV datamining: CFC 243, TerritoryType 674, BNpcName 6221, and Action IDs",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "consolegameswiki",
      title: "The Pool of Tribute",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Pool_of_Tribute",
      kind: "wiki",
      revision: "oldid 858242",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pocket-guide",
      title: "The Pool of Tribute (Hard) — Trial Guide",
      url: "https://ffxiv.guide/sb/susano",
      kind: "article",
      author: "FFXIV Pocket Guide",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
