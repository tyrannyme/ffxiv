import type { EncounterGuide } from "../types";

/** Covers The Lost City of Amdapor (Hard), CFC 140. */
export const THE_LOST_CITY_OF_AMDAPOR_HARD_GUIDE = {
  schemaVersion: 3,
  id: "the-lost-city-of-amdapor-hard-en-generated-1",
  dutyId: "cfc:140",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T12:03:00.000Z",
  tracking: {
    mode: "sequence",
  },
  sections: [
    {
      id: "achamoth",
      order: 10,
      kind: "boss",
      name: "Achamoth",
      bossNameId: 4744,
      watch: {
        enterWhen: [{ type: "target", names: ["Achamoth"], nameIds: [4744] }],
      },
      cards: [
        {
          id: "achamoth-toxic-squamae",
          type: "lead",
          placement: "lead",
          mechanicName: "Toxic Squamae",
          command: "Run the tethered cloud around the arena edge.",
          see: "A toxic cloud tethers to a player",
          detail:
            "Keep moving until it fades. Letting the cloud catch its target deals damage, applies Vulnerability Up, and leaves a Pollen puddle that cuts off the arena.",
          cues: ["poison"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "player-guide"],
          },
        },
        {
          id: "achamoth-neura-squamae",
          type: "mechanic",
          placement: "support",
          mechanicName: "Neura Squamae / Enthrallment",
          command: "When the ghosts appear, face the wall.",
          see: "Stationary player ghosts appear where the party stood",
          detail:
            "The ghosts' cones use the facing captured when they appeared. Point them outward so their later Enthrallment cones do not cover the center.",
          cues: ["cleave", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "player-guide"],
          },
        },
      ],
    },
    {
      id: "winged-lion",
      order: 20,
      kind: "boss",
      name: "Winged Lion",
      bossNameId: 4745,
      watch: {
        enterWhen: [{ type: "target", names: ["winged lion", "Winged Lion"], nameIds: [4745] }],
      },
      cards: [
        {
          id: "winged-lion-ancient-holy",
          type: "lead",
          placement: "lead",
          mechanicName: "Ancient Holy",
          command: "Kill the Arcane Sphere before Ancient Holy resolves.",
          see: "The lion rises and leaves an Arcane Sphere below",
          detail:
            "The growing Sphere is the priority over the gargoyles. Leaving it alive makes the end of Ancient Holy hit the whole party for massive damage.",
          cues: ["adds", "raidwide"],
          castActionIds: [5577],
          castBar: {
            abilityName: "Ancient Holy",
            sourceIds: ["cgwiki", "player-guide", "action-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "player-guide", "action-data"],
          },
        },
        {
          id: "winged-lion-elemental-orbs",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ancient Aero / Ancient Stone",
          command: "Pop the growing orb before it detonates.",
          see: "An air or earth orb remains inside a circular wall",
          detail:
            "A player can trigger it early for moderate damage. After Ancient Libra, use a player with the matching resistance-down debuff: Earth for Aero and Wind for Stone.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "player-guide"],
          },
        },
      ],
    },
    {
      id: "kuribu",
      order: 30,
      kind: "boss",
      name: "Kuribu",
      bossNameId: 4747,
      watch: {
        enterWhen: [{ type: "target", names: ["Kuribu"], nameIds: [4747] }],
      },
      cards: [
        {
          id: "kuribu-cure-iv",
          type: "lead",
          placement: "lead",
          mechanicName: "Cure IV",
          command: "Soak the light circle; run from the dark one.",
          see: "Kuribu casts Cure IV; check her Reverse status",
          detail:
            "Without Reverse, each player in the light circle removes a spike and lowers Kuribu's heal; all four prevent it. With Reverse, the dark circle is a proximity attack, so use the arena edge.",
          cues: ["proximity", "stack"],
          castActionIds: [5599, 5600],
          castBar: {
            abilityName: "Cure IV",
            sourceIds: ["cgwiki", "player-guide", "action-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "player-guide", "action-data"],
          },
        },
        {
          id: "kuribu-decoy",
          type: "mechanic",
          placement: "support",
          mechanicName: "Decoy",
          command: "Kill the tethered Putto before returning to Kuribu.",
          see: "A Putto appears during Kuribu's final phase",
          detail:
            "A normal-stance add tethers to Kuribu and heals her; a Reverse-stance add tethers to a player with damaging pressure. Either add takes priority.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "player-guide"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "xivapi-cfc",
      title: "XIVAPI: ContentFinderCondition 140",
      url: "https://v2.xivapi.com/api/sheet/ContentFinderCondition/140?fields=Name%2CImage%2CTerritoryType%2CContentType%2CClassJobLevelRequired%2CItemLevelRequired",
      kind: "game-data",
      revision: "local ffxiv-datamining 76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T12:03:00.000Z",
    },
    {
      id: "xivapi-bnpc",
      title: "XIVAPI: Lost City of Amdapor (Hard) BNpcName rows",
      url: "https://v2.xivapi.com/api/sheet/BNpcName?rows=4744%2C4745%2C4747&fields=Singular&language=en",
      kind: "game-data",
      revision: "local ffxiv-datamining 76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T12:03:00.000Z",
    },
    {
      id: "action-data",
      title: "XIVAPI: action rows for Ancient Holy and Cure IV",
      url: "https://v2.xivapi.com/api/sheet/Action?rows=5577%2C5599%2C5600&fields=Name%2CCast100ms&language=en",
      kind: "game-data",
      revision: "local ffxiv-datamining 76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T12:03:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Lost City of Amdapor (Hard)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Lost_City_of_Amdapor_%28Hard%29",
      kind: "wiki",
      retrievedAt: "2026-08-09T12:03:00.000Z",
    },
    {
      id: "player-guide",
      title: "How To Unlock The Lost City Of Amdapor Hard In FFXIV",
      url: "https://cobraking.pages.dev/posts/how-to-unlock-the-lost-city-of-amdapor-hard-in-ffxiv-fandomspot/",
      kind: "article",
      retrievedAt: "2026-08-09T12:03:00.000Z",
    },
    {
      id: "gamerescape",
      title: "The Lost City of Amdapor (Hard)",
      url: "https://ffxiv.gamerescape.com/wiki/The_Lost_City_of_Amdapor_%28Hard%29",
      kind: "wiki",
      retrievedAt: "2026-08-09T12:03:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
