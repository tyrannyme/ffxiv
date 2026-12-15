import type { EncounterGuide } from "../types";

/**
 * Covers the normal mode. The Tyrant's BNpcName and the phase-transition cast are verified
 * locally; current normal-mode walkthroughs corroborate the reaction advice. No objective index,
 * cast-bar cue, or arena orientation is claimed.
 */
export const AAC_HEAVYWEIGHT_M3_GUIDE = {
  schemaVersion: 3,
  id: "aac-heavyweight-m3-en-generated-1",
  dutyId: "cfc:1072",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "phased-single-boss",
  },
  sections: [
    {
      id: "the-tyrant-weapons",
      order: 10,
      kind: "boss",
      name: "The Tyrant",
      bossNameId: 14305,
      watch: {
        enterWhen: [{ type: "target", names: ["the Tyrant"], nameIds: [14305] }],
        phases: [
          {
            id: "weapon-phase",
            order: 1,
            name: "Weapons",
            enterWhen: [{ type: "target", names: ["the Tyrant"], nameIds: [14305] }],
          },
          {
            id: "behemoth-phase",
            order: 2,
            name: "Transformed",
            enterWhen: [{ type: "cast", actionIds: [46042] }],
          },
        ],
      },
      cards: [
        {
          id: "draw-steel-weapon-shapes",
          type: "lead",
          placement: "lead",
          mechanicName: "Draw Steel / Smashdown",
          command: "Read the weapon: scythe out, axe out, sword off-cross",
          see: "The Tyrant draws a scythe, axe, or sword",
          detail:
            "The weapon determines the next shape: scythe is a donut, axe is point-blank, and sword is a plus-shaped cross. This same read applies when he jumps to placed weapons.",
          cues: ["donut", "cleave"],
          castActionIds: [46007, 46008, 46009, 46010, 46012, 46014],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "game8", "bossmod"],
          },
        },
        {
          id: "void-stardust-spreads",
          type: "mechanic",
          placement: "support",
          mechanicName: "Void Stardust",
          command: "Spread and make short moves between repeats",
          see: "Every player receives a circular AoE marker",
          detail:
            "Your marked spot is hit repeatedly, including an AoE left on the ground. Keep distance from other players and move only far enough to avoid the next hit.",
          cues: ["spread", "sequence"],
          castActionIds: [46024],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "game8", "bossmod"],
          },
        },
        {
          id: "trophy-weapons-order",
          type: "mechanic",
          placement: "support",
          mechanicName: "Trophy Weapons",
          command: "Follow the tether order and solve each weapon shape",
          see: "Placed weapons tether to The Tyrant in a line",
          detail:
            "He dashes to each weapon in order and repeats its scythe, axe, or sword attack. In the faster Ultimate Trophy Weapons sequence, leave the final weapon location before the tornado cones resolve.",
          cues: ["sequence", "donut"],
          castActionIds: [46028, 46029, 47083, 47084],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "game8", "bossmod"],
          },
        },
        {
          id: "meteorain-rocks-and-tethers",
          type: "lead",
          placement: "lead",
          mechanicName: "Meteorain / Foregone Fatality",
          command: "Tanks intercept lines; keep their blasts off rocks",
          see: "Portals tether to rocks after the soak towers",
          detail:
            "Soak one Meteorain tower each. Tanks stand between a portal and its rock to take the tether, then place their following circles where they will not strike another rock. The party stacks for the healer marker away from rocks.",
          cues: ["tankbuster", "stack"],
          roleNotes: {
            tank: "Intercept one portal-to-rock tether and place its circle away from every rock.",
          },
          castActionIds: [46045, 46048],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "game8", "bossmod"],
          },
        },
        {
          id: "double-tyrannhilation-two-rocks",
          type: "mechanic",
          placement: "support",
          mechanicName: "Double Tyrannhilation",
          command: "Hide behind a rock, then use a second rock",
          see: "The Tyrant begins a long arena-wide attack while rocks remain",
          detail:
            "Line of sight behind a rock to survive. The first blast destroys exposed rocks, so choose a path that leaves another rock to hide behind for the second blast.",
          cues: ["sequence"],
          castActionIds: [46053, 46215],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "game8", "bossmod"],
          },
        },
        {
          id: "flatliner-and-avalanche-platform",
          type: "mechanic",
          placement: "support",
          mechanicName: "Flatliner / Arcadion Avalanche",
          command: "Use the knockback to stay on the safe platform",
          see: "The arena splits, then The Tyrant faces one platform",
          detail:
            "For Flatliner, stand close to the boss so its central knockback does not send you off. During Arcadion Avalanche, move to the half he is not facing; if needed, take a tower knockback across to the surviving half.",
          cues: ["knockback", "push"],
          castActionIds: [46056, 46069],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "game8", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: RM11 The Tyrant encounter module",
      url: "https://github.com/awgil/ffxiv_bossmod/blob/master/BossMod/Modules/Dawntrail/Raid/RM11TheTyrant.cs",
      kind: "code",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "AAC Heavyweight M3 Normal Raid Guide",
      url: "https://www.icy-veins.com/ffxiv/aac-heavyweight-m3-normal-raid-guide",
      kind: "article",
      author: "Lyra",
      revision: "2025-12-19",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game8",
      title: "AAC Heavyweight M3 (Normal) guide",
      url: "https://game8.jp/ff14/750327",
      kind: "community",
      revision: "2026-03-12",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} satisfies EncounterGuide;
