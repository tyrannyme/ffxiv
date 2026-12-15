import type { EncounterGuide } from "../types";

/**
 * Boss/action identities are checked against current game data and BossMod; the reaction priority
 * is synthesized from guide evidence.
 */
export const THE_GRAND_COSMOS_GUIDE = {
  schemaVersion: 3,
  id: "the-grand-cosmos-en-generated-1",
  dutyId: "cfc:692",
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
      id: "seeker-of-solitude",
      order: 10,
      kind: "boss",
      name: "Seeker of Solitude",
      bossNameId: 9041,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Seeker of Solitude"],
            nameIds: [9041],
          },
        ],
      },
      cards: [
        {
          id: "seeker-broom-sweep",
          type: "lead",
          placement: "lead",
          mechanicName: "Tribulation → Sweep",
          command: "Get behind a passing broom; stay out of its lane.",
          see: "Dirt puddles appear as brooms line up at the arena edges",
          detail:
            "The brooms hurt and knock back anyone in their path, then make a large AoE when they reach a puddle. Start on the side with the distant puddles; after the middle broom passes, follow behind it through the clean lane.",
          cues: ["lane", "sequence"],
          castActionIds: [18852],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "seeker-dark-pulse-well",
          type: "mechanic",
          placement: "support",
          mechanicName: "Dark Pulse → Dark Well",
          command: "Stack for Pulse, then spread every circle.",
          see: "A stack marker appears, followed by circles on all players",
          detail:
            "Share Dark Pulse on its marked player. Dark Well follows it, so immediately fan out and keep each circle from overlapping another player.",
          cues: ["stack", "spread"],
          castActionIds: [18282, 18285],
          castBar: {
            abilityName: "Dark Pulse",
            followupAbilityNames: ["Dark Well"],
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
      ],
    },
    {
      id: "leannan-sith",
      order: 20,
      kind: "boss",
      name: "Leannan Sith",
      bossNameId: 9044,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Leannan Sith", "leannan sith"],
            nameIds: [9044],
          },
        ],
      },
      cards: [
        {
          id: "leannan-direct-seeding",
          type: "lead",
          placement: "lead",
          mechanicName: "Direct Seeding → Gardener's Hymn",
          command: "Carry every seed onto a dry tile.",
          see: "Green tiles appear and four seeds land on them",
          detail:
            "Interact with each seed, carry it off the grass, and use the duty action to set it down. A seed left on grass becomes a Lover's Ring; its Toxic Spout is a dangerous party-wide explosion if the add lives.",
          cues: ["adds", "sequence"],
          castActionIds: [18205, 18206, 18208],
          castBar: {
            abilityName: "Direct Seeding",
            followupAbilityNames: ["Gardener's Hymn"],
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "leannan-seed-knockback",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ireful Wind",
          command: "Place each seed one tile upwind of dry ground.",
          see: "A djinn appears at an edge during the later seed phase",
          detail:
            "The knockback moves both you and the seeds one tile away from the djinn just before Gardener's Hymn resolves. Plan the seed's landing tile after that push, not before it.",
          cues: ["knockback", "sequence"],
          castActionIds: [18209],
          castBar: {
            abilityName: "Ireful Wind",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
      ],
    },
    {
      id: "lugus",
      order: 30,
      kind: "boss",
      name: "Lugus",
      bossNameId: 9046,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Lugus"],
            nameIds: [9046],
          },
        ],
      },
      cards: [
        {
          id: "lugus-mortal-flame",
          type: "lead",
          placement: "lead",
          mechanicName: "Mortal Flame",
          command: "Burn your debuff into unused furniture.",
          see: "You gain the burning Mortal Flame debuff",
          detail:
            "Walk into a named piece of furniture to transfer the flame and destroy it. The debuff becomes fatal when it expires; a furnishing can only save one player, so choose an unused nearby object. Culling Blade later drops chandeliers for this.",
          cues: ["sequence"],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "lugus-black-flame-furniture",
          type: "mechanic",
          placement: "support",
          mechanicName: "Otherworldly Heat / Black Flame",
          command: "Spread the red markers away from furniture.",
          see: "Red markers appear over every player before cross-shaped blasts",
          detail:
            "Each player drops a circle and then a cross-shaped floor crack. Keep the hits away from the named furniture needed for Mortal Flame, and leave room between players so the first circles do not overlap.",
          cues: ["spread", "sequence"],
          castActionIds: [18268, 18269],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "bossmod"],
          },
        },
        {
          id: "lugus-fires-domain",
          type: "mechanic",
          placement: "support",
          mechanicName: "Fire's Domain",
          command: "Stretch your tether; keep the charge off the party.",
          see: "Numbered tethers choose players in order",
          detail:
            "Lugus charges each tether target in sequence. Move far enough away to turn your tether purple and aim the line away from allies; after each charge, also avoid the wide cone at that target.",
          cues: ["sequence", "cleave"],
          castActionIds: [18271, 18272, 18273],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Grand Cosmos",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Grand_Cosmos",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Grand Cosmos — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-grand-cosmos",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Grand Cosmos modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Shadowbringers/Dungeon/D09GrandCosmos",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV Datamining: BNpcName and Action sheets",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
