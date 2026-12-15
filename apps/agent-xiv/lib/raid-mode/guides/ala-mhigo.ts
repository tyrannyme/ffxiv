import type { EncounterGuide } from "../types";

/**
 * Boss identities and action shapes are verified from current game data and BossMod; reaction
 * advice is corroborated with guides.
 */
export const ALA_MHIGO_GUIDE = {
  schemaVersion: 3,
  id: "ala-mhigo-en-generated-1",
  dutyId: "cfc:247",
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
      id: "magitek-scorpion",
      order: 10,
      kind: "boss",
      name: "magitek scorpion",
      bossNameId: 6037,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["magitek scorpion"],
            nameIds: [6037],
          },
        ],
      },
      cards: [
        {
          id: "scorpion-target-search-tail-laser",
          type: "lead",
          placement: "lead",
          mechanicName: "Target Search → Tail Laser",
          command: "Bait circles to the edge; keep clear of laser lanes",
          see: "Target Search markers chase players as Tail Laser begins",
          detail:
            "The circles detonate into lingering puddles while the scorpion fires long lanes from its front and rear. Leave the middle usable for the overlap.",
          cues: ["lane", "sequence"],
          castActionIds: [8262, 8264],
          castBar: {
            abilityName: "Target Search",
            followupAbilityNames: ["Tail Laser"],
            sourceIds: ["thonky", "game8", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "game8", "bossmod"],
          },
        },
      ],
    },
    {
      id: "aulus-mal-asina",
      order: 20,
      kind: "boss",
      name: "Aulus mal Asina",
      bossNameId: 6038,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Aulus mal Asina"],
            nameIds: [6038],
          },
        ],
      },
      cards: [
        {
          id: "aulus-mindjack-return",
          type: "lead",
          placement: "lead",
          mechanicName: "Magitek Disruptor → Mindjack",
          command: "Follow your tether back to your body; dodge the Bits",
          see: "You are pulled in, then your spirit is thrown outward on a tether",
          detail:
            "Mindjack leaves you unable to act and slowed until you reach your body. Thread through the Bit attacks rather than stopping in them.",
          cues: ["sequence"],
          castActionIds: [8272, 8270],
          castBar: {
            abilityName: "Magitek Disruptor",
            followupAbilityNames: ["Mindjack"],
            sourceIds: ["thonky", "game8", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "game8", "bossmod"],
          },
        },
        {
          id: "aulus-order-to-fire-demimagicks",
          type: "mechanic",
          placement: "support",
          mechanicName: "Order to Fire + Demimagicks",
          command: "Spread first; dodge the Bit circles and donuts",
          see: "Bits activate while every player receives a circle marker",
          detail:
            "The Bits resolve a targeted circle then a donut around themselves. Do not overlap your Demimagicks marker while fitting into the remaining safe space.",
          cues: ["spread", "sequence"],
          castActionIds: [8280, 8282, 8283, 8286],
          castBar: {
            abilityName: "Order to Fire",
            followupAbilityNames: ["Aetherochemical Grenado", "Integrated Aetheromodulator"],
            sourceIds: ["thonky", "game8", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "game8", "bossmod"],
          },
        },
      ],
    },
    {
      id: "zenos-yae-galvus",
      order: 30,
      kind: "boss",
      name: "Zenos yae Galvus",
      bossNameId: 6039,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Zenos yae Galvus"],
            nameIds: [6039],
          },
        ],
      },
      cards: [
        {
          id: "zenos-aether-transfer-swords",
          type: "lead",
          placement: "lead",
          mechanicName: "Aether Transfer",
          command: "Destroy all three swords before the gauge fills",
          see: "Zenos becomes untargetable and three swords appear with a gauge",
          detail:
            "The sword copies also use the Storm, Swell, and Sword attacks. Keep handling their visible telegraphs while burning the swords.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "game8", "drcoker", "bossmod"],
          },
        },
        {
          id: "zenos-art-of-swell",
          type: "mechanic",
          placement: "support",
          mechanicName: "Art of the Swell",
          command: "Move near Zenos before the knockback",
          see: "Zenos begins the Art of the Swell cast",
          detail:
            "The arena edge is a persistent damage zone, so being knocked back from too far out is costly.",
          cues: ["knockback"],
          castActionIds: [8293],
          castBar: {
            abilityName: "Art of the Swell",
            sourceIds: ["thonky", "game8", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "game8", "bossmod"],
          },
        },
        {
          id: "zenos-art-of-sword",
          type: "mechanic",
          placement: "support",
          mechanicName: "Art of the Sword",
          command: "Spread away from other players",
          see: "Zenos begins the Art of the Sword cast",
          detail:
            "Each player is targeted by a line attack, so overlapping lines can hit party members more than once.",
          cues: ["spread", "lane"],
          castActionIds: [8296],
          castBar: {
            abilityName: "Art of the Sword",
            sourceIds: ["thonky", "game8", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "game8", "bossmod"],
          },
        },
        {
          id: "zenos-lightless-spark",
          type: "mechanic",
          placement: "support",
          mechanicName: "Lightless Spark",
          command: "Tethered player: bait the cone away from the party",
          see: "Zenos tethers a player, then starts Lightless Spark",
          detail:
            "The cone follows the tether target. The marked player should move to an empty direction; everyone else stays clear of it.",
          cues: ["cleave"],
          castActionIds: [8299],
          castBar: {
            abilityName: "Lightless Spark",
            sourceIds: ["thonky", "game8", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "game8", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "thonky",
      title: "Ala Mhigo — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/ala-mhigo",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game8",
      title: "Ala Mhigo Guide (FF14)",
      url: "https://game8.jp/ff14/328344",
      kind: "article",
      author: "Game8 FF14 editorial team",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "drcoker",
      title: "Ala Mhigo (Duty)",
      url: "https://drcokergaming.com/ffxiv/dungeons/Ala%20Mhigo%20%28Duty%29",
      kind: "article",
      author: "Dr Coker Gaming",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Ala Mhigo dungeon modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Stormblood/Dungeon/D06AlaMhigo",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV Datamining: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
