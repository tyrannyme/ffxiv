import type { EncounterGuide } from "../types";

/**
 * Identity and action geometry are verified from local game data/BossMod; player-facing priorities
 * are corroborated by current guides.
 */
export const PAGLTHAN_GUIDE = {
  schemaVersion: 3,
  id: "paglthan-en-generated-1",
  dutyId: "cfc:777",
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
      id: "amhuluk",
      order: 10,
      kind: "boss",
      name: "Amhuluk",
      bossNameId: 10075,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Amhuluk"],
            nameIds: [10075],
          },
        ],
      },
      cards: [
        {
          id: "amhuluk-lightning-bolt",
          type: "lead",
          placement: "lead",
          mechanicName: "Lightning Bolt",
          command: "Pass your circle to a free lightning rod",
          see: "Lightning circles follow every player; some outer rods already glow",
          detail:
            "Use a rod without an active circle, then clear its blast. Failing to pass the circle gives Lightning Vulnerability Up, making Electric Burst much more dangerous.",
          cues: ["spread", "sequence"],
          castActionIds: [23627, 23628],
          castBar: {
            abilityName: "Lightning Bolt",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "prima", "bossmod"],
          },
        },
        {
          id: "amhuluk-wide-blaster-spike-flail",
          type: "mechanic",
          placement: "support",
          mechanicName: "Wide Blaster → Spike Flail",
          command: "Move to Amhuluk's side for both cones",
          see: "A wide frontal cone appears, followed immediately by a rear cone",
          detail:
            "The rear Spike Flail resolves with almost no separate warning. Tanks can point both ends toward an arena edge to leave more room for the party.",
          cues: ["cleave", "sequence"],
          castActionIds: [24773, 23631],
          castBar: {
            abilityName: "Wide Blaster",
            followupAbilityNames: ["Spike Flail"],
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "prima", "bossmod"],
          },
        },
      ],
    },
    {
      id: "magitek-core",
      order: 20,
      kind: "boss",
      name: "Magitek Core",
      bossNameId: 10076,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Magitek Core"],
            nameIds: [10076],
          },
        ],
      },
      cards: [
        {
          id: "magitek-core-cannon-lanes",
          type: "lead",
          placement: "lead",
          mechanicName: "Charging cannons",
          command: "Stand in the lane whose cannon is not glowing",
          see: "Two fortress cannons charge blue energy before firing straight lanes",
          detail:
            "Keep checking the glowing cannons while clearing adds. The launch pad appears after each wave; use it to damage the exposed Core before the party is sent back down.",
          cues: ["lane", "adds"],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "prima", "bossmod"],
          },
        },
        {
          id: "magitek-core-ground-to-ground-ballistic",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ground-to-ground Ballistic",
          command: "Aim the knockback into the safe cannon lane",
          see: "A center knockback marker appears while cannon lanes are armed",
          detail:
            "Position so the 10-yalm push lands outside an active cannon lane. Arm's Length and Surecast can prevent the knockback.",
          cues: ["knockback", "lane"],
          castActionIds: [23703],
          castBar: {
            abilityName: "Ground-to-ground Ballistic",
            sourceIds: ["cgwiki", "thonky", "prima", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "prima", "bossmod"],
          },
        },
      ],
    },
    {
      id: "lunar-bahamut",
      order: 30,
      kind: "boss",
      name: "Lunar Bahamut",
      bossNameId: 10077,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Lunar Bahamut"],
            nameIds: [10077],
          },
        ],
      },
      cards: [
        {
          id: "lunar-bahamut-twisted-scream-nails",
          type: "lead",
          placement: "lead",
          mechanicName: "Twisted Scream → Lunar Nails",
          command: "Wait at late nails, then move through cleared space",
          see: "Lunar Nails land in staggered pairs and later explode in that order",
          detail:
            "Start near the last nails to appear. Before their blast reaches you, cross a line whose earlier nail explosion has already cleared; later casts add a third pair.",
          cues: ["sequence", "spread"],
          castActionIds: [23367, 24667, 23368],
          castBar: {
            abilityName: "Twisted Scream",
            sourceIds: ["cgwiki", "thonky", "prima", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "prima", "bossmod"],
          },
        },
        {
          id: "lunar-bahamut-lunar-flare",
          type: "mechanic",
          placement: "support",
          mechanicName: "Lunar Flare",
          command: "Take the center or edge safe pocket",
          see: "Purple circles shrink, revealing either a center or edge safe area",
          detail:
            "If an AoE covers the center, use the exposed edge pocket; otherwise the center is safe. Do not commit until the shrinking pattern is clear.",
          cues: ["sequence"],
          castActionIds: [23370, 23371],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "prima", "bossmod"],
          },
        },
        {
          id: "lunar-bahamut-kan-rhai",
          type: "mechanic",
          placement: "support",
          mechanicName: "Kan Rhai",
          command: "Take the cross to an edge, then leave it",
          see: "A cross-shaped marker appears over one or more players",
          detail:
            "Separate the marker from the party. Its first blast fixes a lingering cross at that spot, so move away immediately and stay clear while it pulses.",
          cues: ["spread", "sequence"],
          castActionIds: [23375, 23376],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "prima", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Paglth'an",
      url: "https://ffxiv.consolegameswiki.com/wiki/Paglth%27an",
      kind: "wiki",
      revision: "current page crawled 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "Paglth'an — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/paglthan",
      kind: "article",
      author: "Thonky",
      revision: "page retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "prima",
      title: "Paglth'an Dungeon Guide",
      url: "https://primagames.com/gaming/final-fantasy-xiv-paglth-an-dungeon-guide",
      kind: "article",
      author: "Tim McDonald",
      revision: "2021-04-14",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Paglth'an modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Shadowbringers/Dungeon/D13Paglthan",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
