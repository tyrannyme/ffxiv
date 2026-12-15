import type { EncounterGuide } from "../types";

/**
 * Identity and action data are verified against local game sheets and BossMod; player-facing
 * reactions are corroborated with current community guides.
 */
export const THE_TOWER_OF_ZOT_GUIDE = {
  schemaVersion: 3,
  id: "the-tower-of-zot-en-generated-1",
  dutyId: "cfc:783",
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
      id: "minduruva",
      order: 10,
      kind: "boss",
      name: "Minduruva",
      bossNameId: 10256,
      watch: {
        enterWhen: [{ type: "target", names: ["Minduruva"], nameIds: [10256] }],
      },
      cards: [
        {
          id: "minduruva-transmute",
          type: "lead",
          placement: "lead",
          mechanicName: "Transmute",
          command: "Watch the orb's spell, then take that spell's safe area.",
          see: "An orb travels to an arrow marker after a Transmute spell",
          detail:
            "The stored Manusya III spell resolves from the marked location while Minduruva follows with another spell. Re-read both origins before moving; the boss's Alchemy status shows stored spells.",
          cues: ["sequence"],
          castActionIds: [25242, 25371, 25372],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
      ],
    },
    {
      id: "sanduruva",
      order: 20,
      kind: "boss",
      name: "Sanduruva",
      bossNameId: 10257,
      watch: {
        enterWhen: [{ type: "target", names: ["Sanduruva"], nameIds: [10257] }],
      },
      cards: [
        {
          id: "sanduruva-berserker-spheres",
          type: "lead",
          placement: "lead",
          mechanicName: "Manusya Berserk / Manusya Confuse",
          command: "Find the gap; stand against the wall behind it.",
          see: "Berserker Spheres form a ring, or one Sanduruva clone stays still",
          detail:
            "The spheres explode in huge circles and inflict Berserk. During Confuse, the still clone is real; its edge is the safe gap.",
          cues: ["sequence"],
          castActionIds: [25249, 25253, 25252],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "thonky", "bossmod"],
          },
        },
        {
          id: "sanduruva-manusya-stop",
          type: "mechanic",
          placement: "support",
          mechanicName: "Manusya Stop",
          command: "Spread around the boss before players begin freezing.",
          see: "Sanduruva moves to centre and applies the Stop countdown",
          detail:
            "Each frozen player is hit by an unavoidable line in sequence. Spreading prevents the party taking extra overlap damage.",
          cues: ["spread", "sequence"],
          castActionIds: [25255, 25256],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "thonky", "bossmod"],
          },
        },
      ],
    },
    {
      id: "magus-sisters",
      order: 30,
      kind: "boss",
      name: "the Magus Sisters",
      bossNameId: 10265,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["the Magus Sisters", "Cinduruva"],
            nameIds: [10265, 10259],
          },
        ],
      },
      cards: [
        {
          id: "magus-sisters-priority",
          type: "lead",
          placement: "lead",
          mechanicName: "Target priority",
          command: "Focus Cinduruva first; cleave the other sisters.",
          see: "Minduruva and Sanduruva join Cinduruva in the arena",
          detail:
            "Cinduruva revives a sister killed before her. Once she falls, finish the remaining sisters.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "thonky", "gamer-guides"],
          },
        },
        {
          id: "magus-sisters-delta-fire",
          type: "mechanic",
          placement: "support",
          mechanicName: "Delta Attack: fire",
          command: "Use the donut safe space, then spread your circles.",
          see: "The sisters call, “Insatiable flame, consume our foe!”",
          detail:
            "Line attacks follow the first donut. Wait to leave its safe area until your personal circles need room.",
          cues: ["donut", "spread"],
          castActionIds: [25260, 25263, 25264, 25265],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "thonky", "gamer-guides", "bossmod"],
          },
        },
        {
          id: "magus-sisters-delta-thunder",
          type: "mechanic",
          placement: "support",
          mechanicName: "Delta Attack: thunder",
          command: "Dodge together, then stack on the marked player.",
          see: "The sisters call, “Thunderous tempest, smite our foe!”",
          detail:
            "Lines and circles resolve before a random-player stack marker. Staying near the group keeps the final stack easy to reach.",
          cues: ["stack", "sequence"],
          castActionIds: [25261, 25269, 25270, 25271, 25272],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "thonky", "gamer-guides", "bossmod"],
          },
        },
        {
          id: "magus-sisters-delta-ice",
          type: "mechanic",
          placement: "support",
          mechanicName: "Delta Attack: ice",
          command: "Run from each proximity marker while dodging the lanes.",
          see: "The sisters call, “Glacial ice, entomb our foe!”",
          detail:
            "The first proximity marker is central; another appears at the side reached. Move away from each while continuing to dodge cones and lines.",
          cues: ["proximity", "lane"],
          castActionIds: [25262, 25266, 25267, 25268],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "gamer-guides", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Console Games Wiki: The Tower of Zot",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Tower_of_Zot",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "Icy Veins: The Tower of Zot Quick Dungeon Tips and Guide",
      url: "https://www.icy-veins.com/ffxiv/the-tower-of-zot-quick-dungeon-tips-and-guide",
      kind: "article",
      author: "Lyra",
      revision: "2021-12-07",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "Thonky: The Tower of Zot — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-tower-of-zot",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-guides",
      title: "Gamer Guides: The Magus Sisters Boss (Tower of Zot)",
      url: "https://www.gamerguides.com/final-fantasy-xiv-endwalker/guide/dungeons/the-tower-of-zot/the-magus-sisters-boss-tower-of-zot",
      kind: "article",
      author: "Ben Chard",
      revision: "2023-01-12",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Tower of Zot modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Endwalker/Dungeon/D01TowerOfZot",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
