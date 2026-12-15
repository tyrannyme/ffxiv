import type { EncounterGuide } from "../types";

/**
 * Covers the normal mode. Wicked Thunder is one targetable encounter; action and objective signals
 * beyond the stable target have not been verified live.
 */
export const AAC_LIGHT_HEAVYWEIGHT_M4_GUIDE = {
  schemaVersion: 3,
  id: "aac-light-heavyweight-m4-en-generated-1",
  dutyId: "cfc:991",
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
      id: "wicked-thunder",
      order: 10,
      kind: "boss",
      name: "Wicked Thunder",
      bossNameId: 13057,
      watch: {
        enterWhen: [{ type: "target", names: ["Wicked Thunder"], nameIds: [13057] }],
      },
      cards: [
        {
          id: "sidewise-spark-safe-half",
          type: "lead",
          placement: "lead",
          mechanicName: "Sidewise Spark",
          command: "Move to the side without lightning.",
          see: "Lightning gathers in one of Wicked Thunder's arms",
          detail:
            "The charged side is cleaved. Shadows' Sabbath clones repeat the same tell, so watch each clone's arm and take its safe half before the next one appears.",
          cues: ["cleave", "sequence"],
          castActionIds: [37564, 37565, 37566, 37567],
          castBar: {
            abilityName: "Sidewise Spark",
            sourceIds: ["icy-veins", "skycoach", "clutchpoints", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "skycoach", "clutchpoints", "game-data"],
          },
        },
        {
          id: "stampeding-thunder-safe-column",
          type: "mechanic",
          placement: "support",
          mechanicName: "Stampeding Thunder",
          command: "Move into the one intact outer column.",
          see: "Wicked Thunder brings out her giant cannon at the arena edge",
          detail:
            "The cannon destroys three of the four arena columns after five raidwide hits. Use the untouched far-left or far-right column; do not step onto the destroyed floor.",
          cues: ["raidwide", "sequence"],
          castActionIds: [36150],
          castBar: {
            abilityName: "Stampeding Thunder",
            sourceIds: ["icy-veins", "skycoach", "clutchpoints", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "skycoach", "clutchpoints", "game-data"],
          },
        },
        {
          id: "blast-recall-sequence",
          type: "mechanic",
          placement: "support",
          mechanicName: "Threefold / Fourfold / Fivefold Blast",
          command: "Remember each front/back shot; move or stay in order.",
          see: "The cannon shows orange in front or a blue circle behind",
          detail:
            "The displayed direction is a half-room cleave, and the prefix gives the number of successive hits. Keep the full sequence in memory, then move only when the next shot changes sides.",
          cues: ["cleave", "sequence"],
          castActionIds: [37552],
          castBar: {
            abilityName: "Threefold Blast",
            alternateAbilityNames: ["Fourfold Blast", "Fivefold Blast"],
            sourceIds: ["icy-veins", "skycoach", "clutchpoints", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "skycoach", "clutchpoints", "game-data"],
          },
        },
        {
          id: "bewitching-flight-lines",
          type: "mechanic",
          placement: "support",
          mechanicName: "Bewitching Flight",
          command: "Use the gaps, then keep moving from the lines.",
          see: "Wicked Thunder's wings fire lasers across the arena",
          detail:
            "First avoid the shown line AoEs. Their lightning trails then expand in sequence, often alongside player-targeted circles, so move through cleared gaps rather than returning to a line.",
          cues: ["lane", "sequence"],
          castActionIds: [37560],
          castBar: {
            abilityName: "Bewitching Flight",
            sourceIds: ["icy-veins", "skycoach", "clutchpoints", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "skycoach", "clutchpoints", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "icy-veins",
      title: "AAC Light-heavyweight M4 Normal Raid Guide",
      url: "https://www.icy-veins.com/ffxiv/aac-light-heavyweight-m4-normal-raid-guide",
      kind: "article",
      author: "Lyra",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "skycoach",
      title: "FFXIV AAC Light-heavyweight Raid Guide - Unlock & Loot",
      url: "https://skycoach.gg/blog/final-fantasy-xiv/articles/aac-light-heavyweight-raid-guide",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "clutchpoints",
      title: "Arcadion M4 Guide - Wicked Thunder Raid Mechanics In FFXIV",
      url: "https://clutchpoints.com/gaming/arcadion-m4-guide-wicked-thunder-raid-mechanics-in-ffxiv",
      kind: "article",
      author: "Jesseyriche Cortez",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
