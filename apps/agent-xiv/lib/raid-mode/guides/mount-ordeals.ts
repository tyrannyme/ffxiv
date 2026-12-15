import type { EncounterGuide } from "../types";

/**
 * Covers the normal mode. The movement lock during the fuse solve and the second-form line
 * sequence are the highest-value reactions; uncertain objective data and fixed-orientation arena
 * diagrams are deliberately omitted.
 */
export const MOUNT_ORDEALS_GUIDE = {
  schemaVersion: 3,
  id: "mount-ordeals-en-generated-1",
  dutyId: "cfc:886",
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
      id: "rubicante",
      order: 10,
      kind: "boss",
      name: "Rubicante",
      bossNameId: 12054,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Rubicante"],
            nameIds: [12054],
          },
        ],
      },
      cards: [
        {
          id: "ordeal-of-purgation-solve-before-root",
          type: "lead",
          placement: "lead",
          mechanicName: "Ordeal of Purgation",
          command: "Find the lit rune; stand beside it before the root.",
          see: "A flame follows the ring fuses toward one outer rune",
          detail:
            "The marked rune fires a cone through the arena. Stay to either side of that rune, not in front of it; Penance then prevents movement. On later casts, trace the fuse after the ring rotation.",
          cues: ["sequence"],
          castBar: {
            abilityName: "Ordeal of Purgation",
            sourceIds: ["icy-veins", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamespot", "thonky"],
          },
        },
        {
          id: "add-phase-kill-adds",
          type: "mechanic",
          placement: "support",
          mechanicName: "Rubicante's Power",
          command: "Kill the adds quickly; heal through the ongoing damage.",
          see: "Rubicante becomes untargetable and four Flamesent appear",
          detail:
            "The Power gauge fills during the add phase and strengthens Blazing Rapture. Tanks pick up the adds; avoid the ground circles while the party burns them down.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamespot", "thonky"],
          },
        },
        {
          id: "flamerake-return-to-first-line",
          type: "mechanic",
          placement: "support",
          mechanicName: "Flamerake",
          command: "Dodge the first line, then step into it.",
          see: "The spinning arrow under Rubicante stops and points a line",
          detail:
            "Stay close to the first line's edge. After it resolves, its space is safe from the outward follow-up lines.",
          cues: ["lane", "sequence"],
          castBar: {
            abilityName: "Flamerake",
            sourceIds: ["gamespot", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamespot", "thonky"],
          },
        },
        {
          id: "soulscald-spread-and-use-gaps",
          type: "mechanic",
          placement: "support",
          mechanicName: "Soulscald",
          command: "Spread your line, then move into a gap.",
          see: "Each player gets an outward-facing line marker",
          detail:
            "Do not overlap the first lines. They repeat toward the center, so move between the original lines after they fire.",
          cues: ["spread", "lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamespot", "thonky"],
          },
        },
        {
          id: "sweeping-immolation-resolve-marker",
          type: "mechanic",
          placement: "support",
          mechanicName: "Sweeping Immolation",
          command: "Move to the clear half; stack or spread by marker.",
          see: "One half of the arena is marked while a stack or circles appear",
          detail:
            "Take the stack marker into the unmarked half and share it. If everyone has circles instead, spread within that same safe half.",
          cues: ["stack", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamespot", "thonky"],
          },
        },
        {
          id: "dualfire-separate-tanks",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Dualfire",
          command: "Tanks separate the cones; everyone else stays clear.",
          see: "Both tanks receive large cone markers",
          roleNotes: {
            tank: "Use mitigation and aim your cone away from the other tank and party.",
          },
          cues: ["tankbuster", "cleave"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamespot", "thonky"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "Mount Ordeals Trial Guide",
      url: "https://www.icy-veins.com/ffxiv/mount-ordeals-trial-guide",
      kind: "article",
      author: "Lyra",
      revision: "2023-01-10",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamespot",
      title: "Final Fantasy XIV 6.3 Trial Guide",
      url: "https://www.gamespot.com/articles/final-fantasy-xiv-6-3-mount-ordeals-trial-guide/1100-6510633/",
      kind: "article",
      author: "Jenny Zheng",
      revision: "2023-01-17",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "Mount Ordeals — Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/mount-ordeals",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
