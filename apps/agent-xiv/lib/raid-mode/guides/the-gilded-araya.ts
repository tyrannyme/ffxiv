import type { EncounterGuide } from "../types";

/**
 * CFC, territory, boss name ID, and action identities are verified against current game data and
 * BossMod; mechanic priority is synthesized from current encounter guides.
 */
export const THE_GILDED_ARAYA_GUIDE = {
  schemaVersion: 3,
  id: "the-gilded-araya-en-generated-1",
  dutyId: "cfc:944",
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
      id: "asura",
      order: 10,
      kind: "boss",
      name: "Asura",
      bossNameId: 12351,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Asura"],
            nameIds: [12351],
          },
        ],
      },
      cards: [
        {
          id: "asura-six-bladed-khadga",
          type: "lead",
          placement: "lead",
          mechanicName: "Six-bladed Khadga",
          command: "Follow the cleaves · move into each just-cleaved half",
          see: "Six numbered half-arena wedge telegraphs appear around Asura",
          detail:
            "The six half-room cleaves resolve in the shown order; the final three repeat the first three. Stay close enough to cross into the half that has just resolved instead of trying to outrun the sequence.",
          cues: ["cleave", "sequence"],
          castActionIds: [35976],
          castBar: {
            abilityName: "Six-bladed Khadga",
            sourceIds: ["cgwiki", "destructoid", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "destructoid", "bossmod"],
          },
        },
        {
          id: "asura-iconography-clone",
          type: "mechanic",
          placement: "support",
          mechanicName: "Iconography → Iconic Execution",
          command: "Dodge Asura, then resolve the giant clone's repeat",
          see: "Asura tethers to a giant outer clone and casts an Iconography attack",
          detail:
            "Pedestal Purge is point-blank, then move away from the clone's larger point-blank hit. Wheel of Deincarnation is a donut, then move toward the clone. For Bladewise, dodge Asura's line, then use either side of the clone's wider line.",
          cues: ["sequence", "donut"],
          castActionIds: [35969, 35971, 35973],
          castBar: {
            abilityName: "Iconography: Pedestal Purge",
            alternateAbilityNames: [
              "Iconography: Wheel of Deincarnation",
              "Iconography: Bladewise",
            ],
            followupAbilityNames: ["Iconic Execution"],
            sourceIds: ["cgwiki", "destructoid", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "destructoid", "bossmod"],
          },
        },
        {
          id: "asura-faces",
          type: "mechanic",
          placement: "support",
          mechanicName: "The Face of Wrath / Delight",
          command: "Stand on the floor color opposite the mask",
          see: "The arena becomes red and blue halves, then a red or blue mask appears",
          detail:
            "The floor matching the mask explodes. The visible floor and mask are the reaction cue; do not use the cast name alone to choose a side.",
          cues: ["cleave"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "destructoid", "bossmod"],
          },
        },
        {
          id: "asura-chakra-spreads",
          type: "mechanic",
          placement: "support",
          mechanicName: "Asuri Chakra",
          command: "Take a ring gap · spread if a circle marks you",
          see: "Concentric ring telegraphs fill the floor; later casts mark players with circles",
          detail:
            "Use a narrow gap between the rings. During the later version, keep that gap while separating the marked point-blank circles from the party.",
          cues: ["donut", "spread"],
          castActionIds: [35994],
          castBar: {
            abilityName: "Asuri Chakra",
            sourceIds: ["cgwiki", "destructoid", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "destructoid", "bossmod"],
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
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: T08 Asura",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Endwalker/Trial/T08Asura",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Gilded Araya",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Gilded_Araya",
      kind: "wiki",
      revision: "oldid 1439322",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "destructoid",
      title: "The Gilded Araya, FFXIV Asura trial guide for Patch 6.55",
      url: "https://www.destructoid.com/the-gilded-araya-ffxiv-trial-guide/",
      kind: "article",
      author: "Andrea Shearon",
      revision: "2024-02-06",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
