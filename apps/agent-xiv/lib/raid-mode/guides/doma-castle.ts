import type { EncounterGuide } from "../types";

/**
 * Identity and action shapes are checked against local game data and BossMod; player-facing
 * priorities are corroborated by current guides.
 */
export const DOMA_CASTLE_GUIDE = {
  schemaVersion: 3,
  id: "doma-castle-en-generated-1",
  dutyId: "cfc:241",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "sequence",
  },
  sections: [
    {
      id: "magitek-rearguard",
      order: 10,
      kind: "boss",
      name: "Magitek Rearguard",
      bossNameId: 6200,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["magitek rearguard"],
            nameIds: [6200],
          },
        ],
      },
      cards: [
        {
          id: "rearguard-garlean-fire",
          type: "lead",
          placement: "lead",
          mechanicName: "Garlean Fire",
          command: "Step sideways out of the arrow's path.",
          see: "A large arrow points from the boss toward the arena edge",
          detail:
            "Circles travel outward along the arrow, sometimes in two adjacent lanes. Move perpendicular to the indicated path; do not run ahead of it.",
          cues: ["lane"],
          castActionIds: [8350, 8351],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "rearguard-mines-and-bits",
          type: "mechanic",
          placement: "support",
          mechanicName: "Rearguard Mines and Bits",
          command: "Route around mines and the lit edge bits.",
          see: "Mines cross the floor as bits line up along the edge",
          detail:
            "Mines explode on contact. Edge bits fire narrow lines across the arena, and adjacent active bits make a wider unsafe band.",
          cues: ["lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["pocket-guide", "eorzean-tavern", "bossmod"],
          },
        },
      ],
    },
    {
      id: "magitek-hexadrone",
      order: 20,
      kind: "boss",
      name: "Magitek Hexadrone",
      bossNameId: 6203,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["magitek hexadrone"],
            nameIds: [6203],
          },
        ],
      },
      cards: [
        {
          id: "hexadrone-magitek-missiles",
          type: "lead",
          placement: "lead",
          mechanicName: "Magitek Missiles",
          command: "Stand in the tower before it resolves.",
          see: "A tower appears on the arena floor",
          detail:
            "The tower needs at least one player. Do not let Chain Mine lanes keep you from reaching it.",
          cues: ["stack"],
          castActionIds: [8356, 8357, 8358],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "hexadrone-chain-mine-and-stack",
          type: "mechanic",
          placement: "support",
          mechanicName: "Chain Mine / 2-tonze Magitek Missile",
          command: "Avoid orange lanes, then stack on the marker.",
          see: "Bits tether orange lines across the arena or a stack marker appears",
          detail:
            "Chain Mine lanes damage and knock back players who enter them. When the orange stack marker appears, gather on its target in the remaining safe space.",
          cues: ["lane", "stack"],
          castActionIds: [8355, 8359, 9287],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "eorzean-tavern", "bossmod"],
          },
        },
      ],
    },
    {
      id: "hypertuned-grynewaht",
      order: 30,
      kind: "boss",
      name: "Hypertuned Grynewaht",
      bossNameId: 6205,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Hypertuned Grynewaht"],
            nameIds: [6205],
          },
        ],
      },
      cards: [
        {
          id: "grynewaht-gunsaw",
          type: "lead",
          placement: "lead",
          mechanicName: "Gunsaw",
          command: "Aim the beam into empty space.",
          see: "Grynewaht locks a continuous line on one player",
          detail:
            "The targeted player keeps the piercing line away from allies until it ends. Everyone else should stay clear of its path.",
          cues: ["lane"],
          castActionIds: [8362, 8363],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "grynewaht-prey-charge",
          type: "mechanic",
          placement: "support",
          mechanicName: "Prey / Thermobaric Charge",
          command: "Take Prey to an empty edge, then run away.",
          see: "One player receives Prey and a large tracking circle",
          detail:
            "Drop the proximity blast away from the party and clear of Chain Mine lanes, then leave its location before it resolves.",
          cues: ["proximity"],
          castActionIds: [8366, 8367],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "grynewaht-delay-action-charge",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Delay-action Charge",
          command: "Spread your red circle from everyone else.",
          see: "Large red circles mark selected players",
          detail:
            "Marked circles overlap for damage, so choose separate safe space before they detonate.",
          cues: ["spread"],
          castActionIds: [8364, 8365],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["pocket-guide", "eorzean-tavern", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "xivapi-cfc",
      title: "XIVAPI v2: ContentFinderCondition row 241",
      url: "https://v2.xivapi.com/api/sheet/ContentFinderCondition/241?fields=Name,ContentType.Name,ClassJobLevelRequired,ItemLevelRequired,Image,TerritoryType",
      kind: "game-data",
      revision: "ffxiv-datamining 76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "xivapi-bnpc-actions",
      title: "XIVAPI v2: Doma Castle BNpcName and Action rows",
      url: "https://v2.xivapi.com/api/sheet/Action?rows=8349,8350,8351,8352,8353,8354,8355,8356,8357,8358,8359,8360,8361,8362,8363,8364,8365,8366,8367,8369&fields=Name,Cast100ms",
      kind: "game-data",
      revision: "ffxiv-datamining 76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Doma Castle modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Stormblood/Dungeon/D04DomaCastle",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pocket-guide",
      title: "Doma Castle (Normal) — FFXIV Pocket Guide",
      url: "https://ffxiv.guide/sb/doma-castle",
      kind: "community",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "Doma Castle Dungeon Guide",
      url: "https://eorzeantavern.com/doma-castle/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
