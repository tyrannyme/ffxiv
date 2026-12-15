import type { EncounterGuide } from "../types";

/**
 * The selected cards favor the dungeon's unusual symbol and book-state checks over routine damage
 * and telegraphed AOEs.
 */
export const THE_GREAT_GUBAL_LIBRARY_HARD_GUIDE = {
  schemaVersion: 3,
  id: "the-great-gubal-library-hard-en-generated-1",
  dutyId: "cfc:196",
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
      id: "demon-of-the-tome",
      order: 10,
      kind: "boss",
      name: "Demon of the Tome",
      bossNameId: 5216,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Demon of the Tome"],
            nameIds: [5216],
          },
        ],
      },
      cards: [
        {
          id: "demon-of-the-tome-foil",
          type: "lead",
          placement: "lead",
          mechanicName: "Foil",
          command: "Move through the gaps between falling books",
          see: "Books begin dropping in rapid floor-AoE patterns",
          detail:
            "Keep moving through the safe lanes. Tank the boss sideways so its body does not hide the edge telegraphs.",
          cues: ["lane", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pocket-guide"],
          },
        },
      ],
    },
    {
      id: "liquid-flame",
      order: 20,
      kind: "boss",
      name: "Liquid Flame",
      bossNameId: 5218,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Liquid Flame", "liquid flame"],
            nameIds: [5218],
          },
        ],
      },
      cards: [
        {
          id: "liquid-flame-ferrofluid",
          type: "lead",
          placement: "lead",
          mechanicName: "Ferrofluid",
          command: "Match the boss's sign: close; opposite: far",
          see: "Each player and Liquid Flame receive + or − symbols",
          detail:
            "The wrong distance pulls or pushes you into the fire left around the arena. This follows the tornado form.",
          cues: ["push", "sequence"],
          castActionIds: [6475],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pocket-guide", "action-data"],
          },
        },
        {
          id: "liquid-flame-night-and-day",
          type: "mechanic",
          placement: "support",
          mechanicName: "Seal of Night and Day",
          command: "Stand on the floor sigil matching your marker",
          see: "Sun or moon markers appear over every player",
          detail: "Missing your matching sigil deals damage and applies Vulnerability Up.",
          cues: ["spread"],
          castActionIds: [6473],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pocket-guide", "action-data"],
          },
        },
      ],
    },
    {
      id: "strix",
      order: 30,
      kind: "boss",
      name: "Strix",
      bossNameId: 5219,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Strix"],
            nameIds: [5219],
          },
        ],
      },
      cards: [
        {
          id: "strix-quakes",
          type: "lead",
          placement: "lead",
          mechanicName: "On the Properties of Quakes",
          command: "Stand in a white circle until the quake resolves",
          see: "Strix casts On the Properties of Quakes after white circles appear",
          detail:
            "White circles grant Levitation. Without it, the raidwide stuns you and applies Vulnerability Up.",
          cues: ["raidwide"],
          castActionIds: [6486],
          castBar: {
            abilityName: "On the Properties of Quakes",
            sourceIds: ["cgwiki", "pocket-guide", "action-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pocket-guide", "action-data"],
          },
        },
        {
          id: "strix-tornados",
          type: "mechanic",
          placement: "support",
          mechanicName: "On the Properties of Tornados",
          command: "Stand in a black circle until the tornadoes hit",
          see: "Strix casts On the Properties of Tornados after black circles appear",
          detail:
            "The black circle gives Leaden, preventing the tornadoes from launching you and applying Vulnerability Up. Do not leave early; the check snapshots at damage.",
          cues: ["raidwide"],
          castActionIds: [6487],
          castBar: {
            abilityName: "On the Properties of Tornados",
            sourceIds: ["cgwiki", "pocket-guide", "action-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pocket-guide", "action-data"],
          },
        },
        {
          id: "strix-imp-thunder",
          type: "mechanic",
          placement: "support",
          mechanicName: "Imps → Thunder III",
          command: "After becoming an imp, enter a green circle",
          see: "On the Properties of Imps finishes before purple Thunder III markers",
          detail:
            "Wait for the imp transformation to apply, then use a green circle to clear it before Thunder III. An imp takes heavier thunder damage and cannot use actions.",
          cues: ["sequence", "spread"],
          castActionIds: [6489, 6490],
          castBar: {
            abilityName: "On the Properties of Imps",
            followupAbilityNames: ["On the Properties of Thunder III"],
            sourceIds: ["cgwiki", "pocket-guide", "action-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pocket-guide", "action-data"],
          },
        },
        {
          id: "strix-ecliptic-meteor",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ecliptic Meteor",
          command: "Hide behind a fallen rock before Meteor resolves",
          see: "Behemoth Ward begins casting Ecliptic Meteor after rocks fall",
          detail:
            "Avoid the two rock-drop proximity AoEs, then keep a rock between yourself and Behemoth Ward. With current damage, this sequence may not occur.",
          cues: ["proximity", "sequence"],
          castActionIds: [6493],
          castBar: {
            abilityName: "Ecliptic Meteor",
            sourceIds: ["cgwiki", "pocket-guide", "action-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pocket-guide", "action-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Great Gubal Library (Hard)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Great_Gubal_Library_%28Hard%29",
      kind: "wiki",
      revision: "oldid 1490449",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pocket-guide",
      title: "The Great Gubal Library (Hard)",
      url: "https://ffxiv.guide/hw/the-great-gubal-library-hard",
      kind: "article",
      author: "FFXIV Pocket Guide",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "action-data",
      title: "FFXIV game data: Great Gubal Library (Hard) actions and cast times",
      url: "https://beta.xivapi.com/api/1/sheet/Action?rows=6473,6475,6486,6487,6489,6490,6493&fields=Name,Cast100ms",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "duty-data",
      title: "FFXIV game data: The Great Gubal Library (Hard) duty and encounter names",
      url: "https://beta.xivapi.com/api/1/sheet/ContentFinderCondition/196",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
