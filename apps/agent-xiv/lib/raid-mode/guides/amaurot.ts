import type { EncounterGuide } from "../types";

/**
 * Identity and action details are verified against local game data and BossMod; reaction
 * priorities are corroborated by current guides.
 */
export const AMAUROT_GUIDE = {
  schemaVersion: 3,
  id: "amaurot-en-generated-1",
  dutyId: "cfc:652",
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
      id: "terminus-tethers",
      order: 5,
      kind: "trash",
      name: "Terminus tethers",
      cards: [
        {
          id: "terminus-tethered-adds",
          type: "duty-note",
          placement: "lead",
          when: "A Terminus Detonator or Roiler tethers a player",
          severity: "important",
          command: "Drag the tethered add into the pull and AoE it down",
          see: "A Terminus Detonator or Roiler follows one player on a tether",
          detail:
            "The tether applies a vulnerability debuff. Do not kite the add away from the group; keeping it in the pack lets party AoE remove the extra pressure.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "tavern"],
          },
        },
      ],
    },
    {
      id: "the-first-beast",
      order: 10,
      kind: "boss",
      name: "The First Beast",
      bossNameId: 8201,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["The First Beast"],
            nameIds: [8201],
          },
        ],
      },
      cards: [
        {
          id: "first-beast-meteor-cover",
          type: "lead",
          placement: "lead",
          mechanicName: "Meteor Rain → The Final Sky",
          command: "Spread boulders wide · Hide behind one for the meteor",
          see: "Black Meteor Rain circles mark the healer and DPS, then a side cast begins",
          detail:
            "Let each marker leave its boulder with room between them. The Final Sky is lethal in the open; line-of-sight it behind a boulder, then immediately use the narrow lane opposite the boss to avoid the collapsing building.",
          cues: ["proximity", "sequence"],
          castActionIds: [15556, 15558, 15563],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "tavern", "bossmod"],
          },
        },
      ],
    },
    {
      id: "terminus-bellwether",
      order: 20,
      kind: "boss",
      name: "Terminus Bellwether",
      bossNameId: 8202,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Terminus Bellwether"],
            nameIds: [8202],
          },
        ],
      },
      cards: [
        {
          id: "bellwether-wave-priority",
          type: "lead",
          placement: "lead",
          mechanicName: "Wave phase",
          command: "Kill tethering adds first · Dodge the ground circles",
          see: "Bellwether leaves and repeated Terminus waves enter the arena",
          detail:
            "Terminus Detonators and Roilers tether players and add vulnerability pressure. Burn waves as they arrive; do not leave them alive for Bellwether's return.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "tavern", "bossmod"],
          },
        },
        {
          id: "bellwether-death-burst",
          type: "mechanic",
          placement: "support",
          mechanicName: "Burst",
          command: "Heal the death explosion · Burn before stacks climb",
          see: "Bellwether begins its long Burst cast and grows larger",
          detail:
            "Each completed Burst raises Bloated stacks and increases damage dealt and taken. The boss still detonates for raidwide damage when killed, even during the cast.",
          cues: ["raidwide"],
          castActionIds: [15568, 15569],
          castBar: {
            abilityName: "Burst",
            sourceIds: ["cgwiki", "bossmod"],
          },
          roleNotes: {
            healer: "Save enough healing for the unavoidable explosion on death.",
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "tavern", "bossmod"],
          },
        },
      ],
    },
    {
      id: "therion",
      order: 30,
      kind: "boss",
      name: "Chthonic Riddle: Therion",
      bossNameId: 8210,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Chthonic Riddle: Therion", "Therion"],
            nameIds: [8210],
          },
        ],
      },
      cards: [
        {
          id: "therion-apokalypsis-ledge",
          type: "lead",
          placement: "lead",
          mechanicName: "Apokalypsis",
          command: "Move to an intact side ledge before the line fires",
          see: "A massive line covers the platform; side outcroppings remain clear",
          detail:
            "The pink-cracked ledge will collapse on the next Apokalypsis and drop anyone on it. Track the crack, use the other intact outcropping, and avoid the fire behind Therion.",
          cues: ["lane", "sequence"],
          castActionIds: [15575, 15577],
          castBar: {
            abilityName: "Apokalypsis",
            sourceIds: ["cgwiki", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "tavern", "bossmod"],
          },
        },
        {
          id: "therion-deathly-ray-masks",
          type: "mechanic",
          placement: "support",
          mechanicName: "Deathly Ray — Masks",
          command: "Stay healthy · Move after the first side fires",
          see: "Faces appear on both sides of the platform and draw straight lanes",
          detail:
            "There is no reliable first-side tell. One side fires before the other, so keep enough health to survive a wrong first guess and cross only after its ray resolves.",
          cues: ["lane", "sequence"],
          castActionIds: [15579, 15580, 15581],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "tavern", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV datamining: ContentFinderCondition and Action sheets",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Amaurot",
      url: "https://ffxiv.consolegameswiki.com/wiki/Amaurot",
      kind: "wiki",
      revision: "oldid 1485564",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "tavern",
      title: "Amaurot Dungeon Guide – Boss Mechanics & Strategy",
      url: "https://eorzeantavern.com/amaurot/",
      kind: "article",
      author: "Eorzean Tavern",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Amaurot modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Shadowbringers/Dungeon/D06Amaurot",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
