import type { EncounterGuide } from "../types";

/**
 * Covers the normal mode. The transition replaces Zoraal Ja's actor, so phase tracking uses
 * verified casts rather than guessing a second BNpcName identity.
 */
export const EVERKEEP_GUIDE = {
  schemaVersion: 3,
  id: "everkeep-en-generated-1",
  dutyId: "cfc:995",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "phased-single-boss",
  },
  sections: [
    {
      id: "zoraal-ja",
      order: 10,
      kind: "boss",
      name: "Zoraal Ja",
      bossNameId: 12881,
      watch: {
        enterWhen: [{ type: "target", names: ["Zoraal Ja"], nameIds: [12881] }],
        phases: [
          {
            id: "zoraal-ja-opening",
            order: 1,
            name: "Zoraal Ja",
            enterWhen: [{ type: "target", names: ["Zoraal Ja"], nameIds: [12881] }],
          },
          {
            id: "distorted-grid",
            order: 2,
            name: "Distorted grid",
            enterWhen: [{ type: "cast", actionIds: [37716] }],
          },
          {
            id: "smiting-circuit",
            order: 3,
            name: "Smiting Circuit",
            enterWhen: [{ type: "cast", actionIds: [37731] }],
          },
        ],
      },
      cards: [
        {
          id: "vollok-sync-project-pattern",
          type: "lead",
          placement: "lead",
          mechanicName: "Vollok → Sync",
          command: "Copy the outer sword pattern into your grid.",
          see: "Sword tiles light up on an outer platform, then your platform glows",
          detail:
            "The outer platform's marked squares resolve on the matching squares of the central grid. Find the empty quadrant before the hits land; repeated Sync casts require a new safe quadrant.",
          cues: ["sequence"],
          castActionIds: [37719, 37721],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "thonky", "bossmod"],
          },
        },
        {
          id: "vorpal-trail-double-edged-swords",
          type: "mechanic",
          placement: "support",
          mechanicName: "Vorpal Trail → Double-edged Swords",
          command: "Leave center, return after the fan, then swap sides.",
          see: "Edge swords fan inward and back out as two half-room cleaves begin",
          detail:
            "Move out when the sword lines reach the middle, return as they fan outward, then take the first safe half and cross after its cleave. Do not step into the blue outer border.",
          cues: ["lane", "sequence"],
          castActionIds: [37710, 37713],
          castBar: {
            abilityName: "Double-edged Swords",
            sourceIds: ["icy-veins", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "thonky", "bossmod"],
          },
        },
        {
          id: "smiting-circuit-in-out",
          type: "mechanic",
          placement: "support",
          mechanicName: "Smiting Circuit",
          command: "Read the floating blades: go in or out.",
          see: "Zoraal Ja's glowing blades float inside or outside his hitbox",
          detail:
            "Blades inside his hitbox mean a point-blank circle: move out. Blades floating outside mean a donut: stand in his targeting ring. The blade position—not the cast bar—is the fast cue.",
          cues: ["donut"],
          castActionIds: [37731],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "thonky", "bossmod"],
          },
        },
        {
          id: "dawn-of-an-age-center",
          type: "mechanic",
          placement: "support",
          mechanicName: "Dawn of an Age",
          command: "Get into the small center platform and mitigate.",
          see: "The outer edge is marked while Zoraal Ja casts Dawn of an Age",
          detail:
            "This raidwide changes the arena to the small central grid. The marked outer floor disappears, so enter the center before it resolves; falling is possible during the distorted phase.",
          cues: ["raidwide"],
          castActionIds: [37716],
          castBar: {
            abilityName: "Dawn of an Age",
            sourceIds: ["icy-veins", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "thonky", "bossmod"],
          },
        },
        {
          id: "dutys-edge-line-stack",
          type: "mechanic",
          placement: "support",
          mechanicName: "Duty's Edge",
          command: "Line up behind the marked player; stay for all hits.",
          see: "One player receives the linear stack marker",
          detail:
            "It is a four-hit line stack. Unmarked players stack in a line with the target; mitigate and heal through the full sequence instead of scattering after the first hit.",
          cues: ["line-stack"],
          castActionIds: [37748],
          castBar: {
            abilityName: "Duty's Edge",
            sourceIds: ["icy-veins", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "thonky", "bossmod"],
          },
        },
        {
          id: "half-circuit-combination",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Half Circuit",
          command: "Solve in or out, then take the safe half and spread.",
          see: "A floating blade and a raised blade telegraph an in/out plus half-arena hit",
          detail:
            "Use the floating blade as for Smiting Circuit, while avoiding the half under the raised blade. Circle markers follow immediately after: separate before they resolve.",
          cues: ["donut", "spread"],
          castActionIds: [37739, 37740],
          castBar: {
            abilityName: "Half Circuit",
            sourceIds: ["icy-veins", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "thonky", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "Everkeep Trial Guide",
      url: "https://www.icy-veins.com/ffxiv/everkeep-trial-guide",
      kind: "article",
      author: "Lyra",
      revision: "2024-07-01",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "Everkeep — Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/everkeep",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Everkeep",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Dawntrail/Trial/T03Everkeep",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
