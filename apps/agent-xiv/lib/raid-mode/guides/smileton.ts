import type { EncounterGuide } from "../types";

/**
 * Local game sheets verify identity and action names; current practitioner guides corroborate the
 * player-facing responses.
 */
export const SMILETON_GUIDE = {
  schemaVersion: 3,
  id: "smileton-en-generated-1",
  dutyId: "cfc:794",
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
      id: "face",
      order: 10,
      kind: "boss",
      name: "Face",
      bossNameId: 10331,
      watch: {
        enterWhen: [{ type: "target", names: ["Face"], nameIds: [10331] }],
      },
      cards: [
        {
          id: "face-lines-of-fire",
          type: "lead",
          placement: "lead",
          mechanicName: "Lines of Fire",
          command: "Take the face color opposite your current debuff.",
          see: "Face tethers to blue smiley or red frowny face tablets",
          detail:
            "Track your current debuff. The same color again causes heavy damage and Down for the Count; after Upside Down, reassess the tablet colors before choosing a lane.",
          cues: ["lane"],
          castActionIds: [26421],
          castBar: {
            abilityName: "Lines of Fire",
            sourceIds: ["icy-veins", "eorzean-tavern", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "eorzean-tavern", "game-data"],
          },
        },
      ],
    },
    {
      id: "frameworker",
      order: 20,
      kind: "boss",
      name: "Frameworker",
      bossNameId: 10333,
      watch: {
        enterWhen: [{ type: "target", names: ["Frameworker"], nameIds: [10333] }],
      },
      cards: [
        {
          id: "frameworker-leap-forward",
          type: "lead",
          placement: "lead",
          mechanicName: "Leap Forward / Print Workers",
          command: "Find the wall clear of every arrow.",
          see: "Arrows show the boss's and workers' jump directions",
          detail:
            "The landing areas explode. During Print Workers, read every worker as well as the boss; later patterns can resolve workers first and the boss afterward.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamer-guides", "eorzean-tavern"],
          },
        },
        {
          id: "frameworker-omnidimensional-onslaught",
          type: "mechanic",
          placement: "support",
          mechanicName: "Omnidimensional Onslaught",
          command: "Start intercardinal, then move cardinal.",
          see: "Cardinal cones prepare before the intercardinal set",
          detail:
            "The first cones fire on the cardinals; take an intercardinal gap, then move into the cleared cardinal space for the second wave.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamer-guides", "eorzean-tavern", "game-data"],
          },
        },
      ],
    },
    {
      id: "the-big-cheese",
      order: 30,
      kind: "boss",
      name: "the Big Cheese",
      bossNameId: 10336,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["the Big Cheese", "The Big Cheese"],
            nameIds: [10336],
          },
        ],
      },
      cards: [
        {
          id: "big-cheese-explosives-distribution",
          type: "lead",
          placement: "lead",
          mechanicName: "Explosives Distribution",
          command: "Move to the half no bomb will reach.",
          see: "Conveyor arrows show each explosive's travel distance",
          detail:
            "One arrow stops near; three arrows travel far. Read both belts before moving, then keep clear of any bombs already placed in the arena.",
          cues: ["lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "eorzean-tavern", "game-data"],
          },
        },
        {
          id: "big-cheese-disassembler",
          type: "mechanic",
          placement: "support",
          mechanicName: "Left / Right Disassembler",
          command: "Move to the side opposite the named arm.",
          see: "The Big Cheese casts Left or Right Disassembler",
          detail:
            "The name is from the boss's perspective. Preserve the conveyor safe half and avoid any active bomb radius while taking the cleave-safe side.",
          cues: ["cleave"],
          castActionIds: [26447, 26448],
          castBar: {
            abilityName: "Right Disassembler",
            alternateAbilityNames: ["Left Disassembler"],
            sourceIds: ["eorzean-tavern", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "eorzean-tavern", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "icy-veins",
      title: "Icy Veins: Smileton Full Dungeon Guide",
      url: "https://www.icy-veins.com/ffxiv/smileton-full-dungeon-guide",
      kind: "article",
      author: "Lyra",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-guides",
      title: "Gamer Guides: Frameworker Boss (Smileton)",
      url: "https://www.gamerguides.com/final-fantasy-xiv-endwalker/guide/dungeons/smileton/frameworker-boss-smileton",
      kind: "article",
      author: "Ben Chard",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "Eorzean Tavern: Smileton Dungeon Guide",
      url: "https://eorzeantavern.com/smileton/",
      kind: "article",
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
