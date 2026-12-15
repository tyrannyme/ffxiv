import type { EncounterGuide } from "../types";

/**
 * Stable duty, target, and action identities come from local game sheets and BossMod; mechanic
 * priority is corroborated by current guides.
 */
export const SOHM_AL_GUIDE = {
  schemaVersion: 3,
  id: "sohm-al-en-generated-1",
  dutyId: "cfc:37",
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
      id: "raskovnik",
      order: 10,
      kind: "boss",
      name: "Raskovnik",
      bossNameId: 3791,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Raskovnik"],
            nameIds: [3791],
          },
        ],
      },
      cards: [
        {
          id: "raskovnik-hornets",
          type: "lead",
          placement: "lead",
          mechanicName: "Sweet Scent → Flower Devour",
          command: "Kill hornets before they reach Raskovnik",
          see: "Dravanian Hornets spawn and slowly walk toward the boss",
          detail:
            "A marked player is pulled in before Flower Devour. Hornets caught in that blast give Raskovnik stacking damage, so clear them before the pull resolves.",
          cues: ["adds"],
          castActionIds: [5013, 5010],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
      ],
    },
    {
      id: "myath",
      order: 20,
      kind: "boss",
      name: "Myath",
      bossNameId: 3793,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Myath"],
            nameIds: [3793],
          },
        ],
      },
      cards: [
        {
          id: "myath-last-song",
          type: "lead",
          placement: "lead",
          mechanicName: "The Last Song",
          command: "Kill Chyme of the Mountain before its cast ends",
          see: "The large green Chyme of the Mountain appears",
          detail:
            "The Chyme begins a long room-wide cast on the second add wave. Swap immediately; the cast deals very high party-wide damage if it completes.",
          cues: ["adds", "raidwide"],
          castActionIds: [4995],
          castBar: {
            abilityName: "The Last Song",
            sourceIds: ["cgwiki", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "myath-mad-dash",
          type: "mechanic",
          placement: "support",
          mechanicName: "Mad Dash",
          command: "Red: stack on the target · Blue: spread from them",
          see: "Myath jumps onto a red or blue blob before charging a player",
          detail:
            "The blob color predicts the marker: red is a shared hit, while blue gives the target a personal AoE.",
          cues: ["stack", "spread"],
          castActionIds: [3808, 3809],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
      ],
    },
    {
      id: "tioman",
      order: 30,
      kind: "boss",
      name: "Tioman",
      bossNameId: 3798,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Tioman"],
            nameIds: [3798],
          },
        ],
      },
      cards: [
        {
          id: "tioman-comet",
          type: "lead",
          placement: "lead",
          mechanicName: "Comet",
          command: "Green marker: go edge, then run from its drop point",
          see: "A green comet marker appears over one or more non-tanks",
          detail:
            "Place the marker at the edge away from the tank. When it disappears, immediately leave that location to reduce the following proximity damage.",
          cues: ["proximity"],
          castActionIds: [3816, 3814],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "yoshushu"],
          },
        },
        {
          id: "tioman-wings",
          type: "mechanic",
          placement: "support",
          mechanicName: "Wing phase",
          command: "Attack both wings; take Heavensfall away from the group",
          see: "Tioman becomes invulnerable and both wings appear as targets",
          detail:
            "Heavensfall repeatedly puts circles on a player during this phase. Take your circle from the group, dodge the follow-up circles, and stay on the wings.",
          cues: ["adds", "spread"],
          castActionIds: [3818],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV datamining: BNpcName and Action sheets",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Sohm Al modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Heavensward/Dungeon/D02SohmAl",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Sohm Al",
      url: "https://ffxiv.consolegameswiki.com/wiki/Sohm_Al_",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "Sohm Al Dungeon Guide",
      url: "https://eorzeantavern.com/sohm-al/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "yoshushu",
      title: "Sohm Al beginner guide",
      url: "https://ru-eka.com/archives/2626",
      kind: "community",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
