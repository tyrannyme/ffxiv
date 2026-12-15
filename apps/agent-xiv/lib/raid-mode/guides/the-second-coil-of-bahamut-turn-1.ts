import type { EncounterGuide } from "../types";

/**
 * Covers The Second Coil of Bahamut - Turn 1. Rafflesia's target identity is verified locally;
 * mechanic priority and cast presentation remain unreviewed in the live duty.
 */
export const THE_SECOND_COIL_OF_BAHAMUT_TURN_1_GUIDE = {
  schemaVersion: 3,
  id: "the-second-coil-of-bahamut-turn-1-en-generated-1",
  dutyId: "cfc:98",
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
      id: "rafflesia",
      order: 10,
      kind: "boss",
      name: "Rafflesia",
      bossNameId: 2609,
      watch: {
        enterWhen: [{ type: "target", names: ["Rafflesia"], nameIds: [2609] }],
      },
      cards: [
        {
          id: "blighted-bouquet-stop",
          type: "lead",
          placement: "lead",
          mechanicName: "Blighted Bouquet",
          command: "Stop completely until Blighted Bouquet resolves.",
          see: "Rafflesia begins casting Blighted Bouquet",
          detail:
            "Do not move, attack, or use abilities as the cast finishes. The attack kills players who are still taking an action, so set your position and sheathe if needed.",
          cues: ["sequence"],
          castActionIds: [1949],
          castBar: {
            abilityName: "Blighted Bouquet",
            sourceIds: ["console-games-wiki", "gamerescape", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "gamerescape", "game-data"],
          },
        },
        {
          id: "thorn-whip-break-tethers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Thorn Whip",
          command: "Spread apart until every thorn tether breaks.",
          see: "Thorny vine tethers link party members",
          detail:
            "The tethers deal continuous damage until stretched beyond their starting length. Stack before the mechanic so every pair has room to separate; avoid pulling through briar patches.",
          cues: ["spread"],
          castActionIds: [1944],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "gamerescape", "game-data"],
          },
        },
        {
          id: "floral-trap-devour",
          type: "mechanic",
          placement: "support",
          mechanicName: "Floral Trap → Devour",
          command: "Break tethers, then stay out of Rafflesia's melee.",
          see: "A player receives the yellow Floral Trap marker",
          detail:
            "Floral Trap pulls players toward Rafflesia, then Devour immediately eats anyone in melee range and grants the boss Damage Up. The marked player uses a briar patch or knockback resistance to avoid the pull; everyone else moves across the boss and waits for Devour to finish.",
          cues: ["sequence"],
          castActionIds: [1945, 1946],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "gamerescape", "game-data"],
          },
        },
        {
          id: "honey-hornet",
          type: "mechanic",
          placement: "support",
          mechanicName: "Viscid Emission",
          command: "Kill the hornet; get the Honey target devoured.",
          see: "Viscid Emission marks a player with Honey and a hornet appears",
          detail:
            "The hornet follows its Honey target and eventually kills them with Sharp Sting. Kill it promptly. During the next Devour, let the Honey target be eaten so Devour removes Honey; heal after Spit releases them.",
          cues: ["adds", "sequence"],
          castActionIds: [1948, 1955],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "gamerescape", "game-data"],
          },
        },
        {
          id: "synced-expectation",
          type: "duty-note",
          placement: "reference",
          when: "Party settings",
          severity: "useful",
          command: "Later tells may never appear in an unsynced burn.",
          detail:
            "The guide assumes level 50 and minimum item level 90 sync. An Undersized Party can defeat Rafflesia before later mechanics appear, so its timing is not a reliable rehearsal for a synced clear.",
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["game-data", "console-games-wiki"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "console-games-wiki",
      title: "The Second Coil of Bahamut - Turn 1",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Second_Coil_of_Bahamut_-_Turn_1",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamerescape",
      title: "The Second Coil of Bahamut - Turn 1",
      url: "https://ffxiv.gamerescape.com/wiki/The_Second_Coil_of_Bahamut_-_Turn_1",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, TerritoryType, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
