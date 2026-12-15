import type { EncounterGuide } from "../types";

/** Target and action identity is verified against current local game data. */
export const THE_TOWER_OF_BABIL_GUIDE = {
  schemaVersion: 3,
  id: "the-tower-of-babil-en-generated-1",
  dutyId: "cfc:785",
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
      id: "barnabas",
      order: 10,
      kind: "boss",
      name: "Barnabas",
      bossNameId: 10279,
      watch: {
        enterWhen: [{ type: "target", names: ["Barnabas"], nameIds: [10279] }],
      },
      cards: [
        {
          id: "barnabas-dynamic-pound-polarity",
          type: "lead",
          placement: "lead",
          mechanicName: "Dynamic Pound",
          command: "Stand close for a push; far for a pull.",
          see: "A + or − line splits the arena and you receive a polarity",
          detail:
            "Match the arena line's polarity and you are pushed away; the opposite polarity pulls you in. Set your distance so neither movement sends you into the line or electric rim.",
          cues: ["push", "lane"],
          castActionIds: [25157, 25326],
          castBar: {
            abilityName: "Dynamic Pound",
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
          id: "barnabas-dynamic-scrapline-polarity",
          type: "mechanic",
          placement: "support",
          mechanicName: "Dynamic Scrapline",
          command: "Stand in the circle to be pushed; edge to be pulled.",
          see: "Barnabas has a + or − polarity over a point-blank circle",
          detail:
            "The same polarity pushes you out; the opposite polarity pulls you in. Resolve the movement before the point-blank circle and outer electric rim punish the wrong distance.",
          cues: ["push", "donut"],
          castActionIds: [25158, 25328],
          castBar: {
            abilityName: "Dynamic Scrapline",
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
      id: "lugae",
      order: 20,
      kind: "boss",
      name: "Lugae",
      bossNameId: 10281,
      watch: {
        enterWhen: [{ type: "target", names: ["Lugae"], nameIds: [10281, 10282] }],
      },
      cards: [
        {
          id: "lugae-panels",
          type: "lead",
          placement: "lead",
          mechanicName: "Magitek Chakram / Downpour",
          command: "Use purple for Chakram; green for Downpour.",
          see: "Lugae activates a purple Mini plate and green Toad plate",
          detail:
            "Purple gives Minimum so the arena-wide chakrams miss. Green gives Toad and clears the escalating Breathless stacks from Downpour; keep dodging while transformed.",
          cues: ["sequence"],
          castActionIds: [25331, 25333],
          castBar: {
            abilityName: "Magitek Chakram",
            alternateAbilityNames: ["Downpour"],
            sourceIds: ["cgwiki", "thonky", "icy-veins", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "icy-veins", "bossmod"],
          },
        },
      ],
    },
    {
      id: "anima",
      order: 30,
      kind: "boss",
      name: "Anima",
      bossNameId: 10285,
      watch: {
        enterWhen: [{ type: "target", names: ["Anima"], nameIds: [10285, 10288] }],
      },
      cards: [
        {
          id: "anima-lunar-nail",
          type: "lead",
          placement: "lead",
          mechanicName: "Lunar Nail",
          command: "Move to a quadrant without a complete nail square.",
          see: "Lunar Nails link around some quadrants",
          detail:
            "A quadrant enclosed by nails is hit by Phantom Pain. Read the links, then use one of the incomplete quadrants before it resolves.",
          cues: ["sequence"],
          castActionIds: [25342, 21182, 25343],
          castBar: {
            abilityName: "Lunar Nail",
            followupAbilityNames: ["Phantom Pain"],
            sourceIds: ["cgwiki", "thonky", "icy-veins", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "icy-veins", "bossmod"],
          },
        },
        {
          id: "anima-aetherial-pull",
          type: "mechanic",
          placement: "support",
          mechanicName: "Aetherial Pull",
          command: "After the center line clears, run from your tethered orb.",
          see: "A corner orb tethers to you after the center line AoE",
          detail:
            "Run toward the opposite side until the tether straightens. The following pull deals heavy damage and Vulnerability Up if you remain too close.",
          cues: ["push", "sequence"],
          castActionIds: [25345],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "icy-veins", "bossmod"],
          },
        },
        {
          id: "anima-oblivating-claw",
          type: "mechanic",
          placement: "support",
          mechanicName: "Obliviating Claw",
          command: "Take the gap, then turn for the second claw wave.",
          see: "Claws spawn on one side, each facing across the room",
          detail:
            "The first side to appear fires first. Stand between its lines, then re-read the opposite side before its delayed lines sweep across.",
          cues: ["lane", "sequence"],
          castActionIds: [25354, 25355, 25356, 25357],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "icy-veins", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Tower of Babil",
      url: "https://ffxiv.consolegameswiki.com/wiki/Tower_of_Babil",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Tower of Babil - Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-tower-of-babil",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "The Tower of Babil Quick Dungeon Tips and Guide",
      url: "https://www.icy-veins.com/ffxiv/the-tower-of-babil-quick-dungeon-tips-and-guide",
      kind: "article",
      author: "Lyra",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Tower of Babil modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Endwalker/Dungeon/D02TowerOfBabil",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
