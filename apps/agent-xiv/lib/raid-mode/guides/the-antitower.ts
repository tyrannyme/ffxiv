import type { EncounterGuide } from "../types";

/**
 * Identity and action IDs are verified against current game data and BossMod; mechanic priority is
 * synthesized from current guides.
 */
export const THE_ANTITOWER_GUIDE = {
  schemaVersion: 3,
  id: "the-antitower-en-generated-1",
  dutyId: "cfc:141",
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
      id: "zuro-roggo",
      order: 10,
      kind: "boss",
      name: "Zuro Roggo",
      bossNameId: 4805,
      watch: {
        objectiveIndex: 0,
        enterWhen: [
          {
            type: "target",
            names: ["Zuro Roggo"],
            nameIds: [4805],
          },
        ],
      },
      cards: [
        {
          id: "zuro-frog-song",
          type: "lead",
          placement: "lead",
          mechanicName: "Frog Song",
          command: "Kill the two Choirtoads to end the frog song",
          see: "The boss starts singing as Water Bomb circles keep appearing",
          detail:
            "The song turns the healer and one DPS into frogs and deals light party damage. Finish the two Poroggo Choirtoads to remove the frogs and stop the sequence.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "bossmod"],
          },
        },
      ],
    },
    {
      id: "ziggy",
      order: 20,
      kind: "boss",
      name: "Ziggy",
      bossNameId: 4808,
      watch: {
        objectiveIndex: 1,
        enterWhen: [
          {
            type: "target",
            names: ["Ziggy"],
            nameIds: [4808],
          },
        ],
      },
      cards: [
        {
          id: "ziggy-jittering-jounce",
          type: "lead",
          placement: "lead",
          mechanicName: "Jittering Jounce",
          command: "Tethered player: hide behind a Stardust rock",
          see: "A crosshair and tether mark one player after Ziggy takes careful aim",
          detail:
            "Break Ziggy's line of sight with a surviving rock. The struck rock then explodes, so everyone else moves away from that rock after the shot.",
          cues: ["sequence"],
          castActionIds: [31833, 31840],
          castBar: {
            abilityName: "Jittering Jounce",
            sourceIds: ["thonky", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "gamerescape", "bossmod"],
          },
        },
      ],
    },
    {
      id: "calcabrina",
      order: 30,
      kind: "boss",
      name: "Calcabrina",
      bossNameId: 4813,
      watch: {
        objectiveIndex: 2,
        enterWhen: [
          {
            type: "target",
            names: ["Calcabrina"],
            nameIds: [4813],
          },
        ],
      },
      cards: [
        {
          id: "calcabrina-dollhouse",
          type: "lead",
          placement: "lead",
          mechanicName: "Dollhouse",
          command: "Kill the dolls quickly to free trapped allies",
          see: "Half the party is captured as the dolls appear",
          detail:
            "Calcabrina repeats Slapstick while the captures persist, so prioritize the dolls over the boss until every ally is freed.",
          cues: ["adds", "raidwide"],
          castActionIds: [5561, 5560],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamerescape", "bossmod"],
          },
        },
        {
          id: "calcabrina-terrifying-glance",
          type: "mechanic",
          placement: "support",
          mechanicName: "Terrifying Glance",
          command: "Eye-marked player: turn away and face away from allies",
          see: "A red eye appears over one player",
          detail:
            "Calcabrina aims a Confusion cone at that player; nearby players must also look away from the boss.",
          cues: ["cleave"],
          castActionIds: [5559],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "gamerescape", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Antitower",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Antitower",
      kind: "wiki",
      revision: "oldid 1506596",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Antitower — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-antitower",
      kind: "article",
      author: "Thonky",
      revision: "2022-10-12",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamerescape",
      title: "The Antitower",
      url: "https://ffxiv.gamerescape.com/wiki/The_Antitower",
      kind: "wiki",
      revision: "retrieved page",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "The Antitower Dungeon Guide",
      url: "https://eorzeantavern.com/the-antitower/",
      kind: "article",
      author: "Eorzean Tavern",
      revision: "2026-03",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Antitower modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Heavensward/Dungeon/D11Antitower",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: Content Finder and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
