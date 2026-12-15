import type { EncounterGuide } from "../types";

/**
 * Duty and target identities are verified against local game data; reaction advice is corroborated
 * by current practitioner guides.
 */
export const THE_SWALLOWS_COMPASS_GUIDE = {
  schemaVersion: 3,
  id: "the-swallows-compass-en-generated-1",
  dutyId: "cfc:536",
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
      id: "otengu",
      order: 10,
      kind: "boss",
      name: "Otengu",
      bossNameId: 7200,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Otengu"],
            nameIds: [7200],
          },
        ],
      },
      cards: [
        {
          id: "otengu-wile",
          type: "lead",
          placement: "lead",
          mechanicName: "Wile of the Tengu",
          command: "Turn away from Otengu",
          see: "Otengu casts Wile of the Tengu",
          detail:
            "Looking at the gaze gives Hysteria. Set your facing before it resolves, especially while navigating embers.",
          cues: ["sequence"],
          castActionIds: [11159],
          castBar: {
            abilityName: "Wile of the Tengu",
            sourceIds: ["game-data", "pocket-guide", "eorzean-tavern"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "pocket-guide", "eorzean-tavern"],
          },
        },
        {
          id: "otengu-embers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Tengu Embers",
          command: "Weave around the moving flames",
          see: "Embers begin spiraling around the arena",
          detail:
            "Contact adds Suppuration; avoid the flames and their later circular explosions while handling other mechanics.",
          cues: ["sequence", "poison"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "eorzean-tavern"],
          },
        },
      ],
    },
    {
      id: "daidarabotchi",
      order: 20,
      kind: "boss",
      name: "Daidarabotchi",
      bossNameId: 7202,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Daidarabotchi"],
            nameIds: [7202],
          },
        ],
      },
      cards: [
        {
          id: "daidarabotchi-arm-slam",
          type: "lead",
          placement: "lead",
          mechanicName: "Arm slam",
          command: "Move to the side opposite the raised arm",
          see: "Daidarabotchi raises one arm; there is no cast bar",
          detail:
            "The slam hits the arm's side. Watch the boss model rather than waiting for a floor telegraph.",
          cues: ["cleave"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "eorzean-tavern"],
          },
        },
        {
          id: "daidarabotchi-expanding-lake",
          type: "mechanic",
          placement: "support",
          mechanicName: "Expanding lake",
          command: "Move to the outer edge immediately",
          see: "A shimmering lake begins expanding from the arena center",
          detail:
            "Stay out of the lake until it recedes; moving early leaves room for overlapping targeted attacks.",
          cues: ["poison"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "eorzean-tavern"],
          },
        },
      ],
    },
    {
      id: "qitian-dasheng",
      order: 30,
      kind: "boss",
      name: "Qitian Dasheng",
      bossNameId: 7203,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Qitian Dasheng"],
            nameIds: [7203],
          },
        ],
      },
      cards: [
        {
          id: "qitian-both-ends",
          type: "lead",
          placement: "lead",
          mechanicName: "Both Ends",
          command: "Normal staff: out. Glowing staff: in.",
          see: "Qitian casts Both Ends; check whether his staff is normal or enlarged and glowing",
          detail:
            "The normal staff is a point-blank hit; the enlarged glowing staff is a donut that can knock you into the dangerous outer edge.",
          cues: ["donut", "push"],
          castActionIds: [11176, 11177],
          castBar: {
            abilityName: "Both Ends",
            sourceIds: ["game-data", "pocket-guide", "eorzean-tavern"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "pocket-guide", "eorzean-tavern"],
          },
        },
        {
          id: "qitian-monkey-magicks",
          type: "mechanic",
          placement: "support",
          mechanicName: "Monkey Magicks",
          command: "Gather and kill the servants quickly",
          see: "Servants of the Sage spawn and the Monkey Magicks gauge fills",
          detail:
            "The gauge determines the damage of Second Heaven. Prioritize the adds and use area damage to keep the hit survivable.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "eorzean-tavern"],
          },
        },
        {
          id: "qitian-splitting-hairs",
          type: "mechanic",
          placement: "support",
          mechanicName: "Splitting Hairs",
          command: "Bring both shadows down together",
          see: "Qitian splits into two Shadows of the Sage",
          detail:
            "If one shadow dies well before the other, the survivor splits again. Balance damage, then finish both in close succession.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "eorzean-tavern"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pocket-guide",
      title: "The Swallow's Compass (Normal)",
      url: "https://ffxiv.guide/sb/swallows-compass",
      kind: "community",
      author: "MTQcapture",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "The Swallow's Compass Dungeon Guide",
      url: "https://eorzeantavern.com/the-swallows-compass/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} satisfies EncounterGuide;
