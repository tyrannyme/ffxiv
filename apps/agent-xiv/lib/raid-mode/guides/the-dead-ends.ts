import type { EncounterGuide } from "../types";

/**
 * CFC, BNpcName, and action identities are verified locally; player-facing priorities are
 * corroborated by current guide sources.
 */
export const THE_DEAD_ENDS_GUIDE = {
  schemaVersion: 3,
  id: "the-dead-ends-en-generated-1",
  dutyId: "cfc:792",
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
      id: "caustic-grebuloff",
      order: 10,
      kind: "boss",
      name: "Caustic Grebuloff",
      bossNameId: 10313,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Caustic Grebuloff"],
            nameIds: [10313],
          },
        ],
      },
      cards: [
        {
          id: "grebuloff-miasmata-wind",
          type: "lead",
          placement: "lead",
          mechanicName: "Miasmata",
          command: "Find a gap, then drift with the wind.",
          see: "Wind begins blowing across the arena before Miasmata",
          detail:
            "The orb explosions travel with the wind. If Wave of Nausea overlaps, first use the safe space close to the boss, then keep moving with the gap. A hit inflicts Necrosis and must be Esuna'd.",
          cues: ["poison", "sequence"],
          castActionIds: [25916, 25919, 28348],
          castBar: {
            abilityName: "Miasmata",
            followupAbilityNames: ["Necrotic Fluid"],
            sourceIds: ["gamer-guides", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "thonky", "gamer-guides", "bossmod"],
          },
        },
        {
          id: "grebuloff-cough-up-stack",
          type: "mechanic",
          placement: "support",
          mechanicName: "Cough Up / Craven Companionship",
          command: "Keep moving, then join another marked player.",
          see: "Three chasing circles end with red triangle markers",
          detail:
            "Avoid each set of circles. Marked players must pair up to clear Craven Companionship; failing it causes Hysteria during the next mechanic.",
          cues: ["sequence", "stack"],
          castActionIds: [25917, 25918],
          castBar: {
            abilityName: "Cough Up",
            sourceIds: ["gamer-guides", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "thonky", "gamer-guides", "bossmod"],
          },
        },
      ],
    },
    {
      id: "peacekeeper",
      order: 20,
      kind: "boss",
      name: "Peacekeeper",
      bossNameId: 10315,
      watch: {
        enterWhen: [{ type: "target", names: ["Peacekeeper"], nameIds: [10315] }],
      },
      cards: [
        {
          id: "peacekeeper-no-future-overlap",
          type: "lead",
          placement: "lead",
          mechanicName: "No Future",
          command: "Wait out the first rings, then take their gaps.",
          see: "Two overlapping waves of large circles bloom from the center",
          detail:
            "Stand in a gap between the first two sets. Once those detonate, move into the cleared gaps in the second wave; the later circles overlap the first pattern.",
          cues: ["sequence", "lane"],
          castActionIds: [25927, 25928],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "gamer-guides", "bossmod"],
          },
        },
        {
          id: "peacekeeper-eclipsing-exhaust",
          type: "mechanic",
          placement: "support",
          mechanicName: "Eclipsing Exhaust",
          command: "Land in a clear edge gap, or cancel the knockback.",
          see: "A center knockback arrow with circles around the edge",
          detail:
            "Position so the push lands between the edge circles. Arm's Length and Surecast prevent the knockback.",
          cues: ["knockback", "sequence"],
          castActionIds: [25931],
          castBar: {
            abilityName: "Eclipsing Exhaust",
            sourceIds: ["icy-veins", "thonky", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "thonky", "bossmod"],
          },
        },
      ],
    },
    {
      id: "ra-la",
      order: 30,
      kind: "boss",
      name: "Ra-la",
      bossNameId: 10316,
      watch: {
        enterWhen: [{ type: "target", names: ["Ra-la"], nameIds: [10316] }],
      },
      cards: [
        {
          id: "ra-la-lifesbreath-butterflies",
          type: "lead",
          placement: "lead",
          mechanicName: "Lifesbreath",
          command: "Hide behind a butterfly facing away from you.",
          see: "Butterflies line up facing north or south",
          detail:
            "Each butterfly fires a long line in the direction it faces, so use the space directly behind one. Being hit inflicts Doom and requires a full heal before it expires.",
          cues: ["lane", "sequence"],
          castActionIds: [25940, 25951],
          castBar: {
            abilityName: "Lifesbreath",
            followupAbilityNames: ["Lamellar Light"],
            sourceIds: ["icy-veins", "thonky", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "thonky", "bossmod"],
          },
        },
        {
          id: "ra-la-loving-embrace-wing",
          type: "mechanic",
          placement: "support",
          mechanicName: "Loving Embrace",
          command: "Move to the side of the unlit wing.",
          see: "One raised wing glows white-blue",
          detail:
            "The glowing wing's side is cleaved. This can overlap Lifesbreath, so establish the safe half before choosing your butterfly.",
          cues: ["cleave", "sequence"],
          castActionIds: [25943, 25944],
          castBar: {
            abilityName: "Loving Embrace",
            sourceIds: ["icy-veins", "thonky", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "thonky", "gamer-guides", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: The Dead Ends",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/ba59c193b71/",
      kind: "official",
      author: "Square Enix",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "The Dead Ends Quick Dungeon Tips and Guide",
      url: "https://www.icy-veins.com/ffxiv/the-dead-ends-quick-dungeon-tips-and-guide",
      kind: "article",
      author: "Lyra",
      revision: "2021-12-10",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Dead Ends — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-dead-ends",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-guides",
      title: "The Dead Ends boss guides",
      url: "https://www.gamerguides.com/final-fantasy-xiv-endwalker/guide/dungeons/the-dead-ends",
      kind: "article",
      author: "Matt Chard",
      revision: "2023-01-12",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Dead Ends modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Endwalker/Dungeon/D06DeadEnds",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
