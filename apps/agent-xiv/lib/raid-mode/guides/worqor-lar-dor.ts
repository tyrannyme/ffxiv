import type { EncounterGuide } from "../types";

/**
 * Covers the level 93 Normal trial, not Worqor Lar Dor (Extreme). The single encounter remains
 * targetable except during the beacon check, so it does not need a phase-tracking model.
 */
export const WORQOR_LAR_DOR_GUIDE = {
  schemaVersion: 3,
  id: "worqor-lar-dor-en-generated-1",
  dutyId: "cfc:832",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
  },
  sections: [
    {
      id: "valigarmanda",
      order: 10,
      kind: "boss",
      name: "Valigarmanda",
      bossNameId: 12854,
      watch: {
        enterWhen: [{ type: "target", names: ["Valigarmanda"], nameIds: [12854] }],
      },
      cards: [
        {
          id: "body-tells-safe-side",
          type: "lead",
          placement: "lead",
          mechanicName: "Body tells",
          command: "Wind: center. Raised claws: leave melee.",
          see: "Valigarmanda spins in wind or raises its front claws",
          detail:
            "Wind makes a donut, while raised claws are a point-blank hit. When its beak opens and gathers energy, use either front corner instead; avoidable hits add Trauma and repeated hits can stun you.",
          cues: ["donut", "cleave"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "thonky", "bossmod"],
          },
        },
        {
          id: "thunderous-breath-levitate",
          type: "mechanic",
          placement: "support",
          mechanicName: "Thunderous Breath",
          command: "Stand on a glowing tile to levitate.",
          see: "Thunderous Breath appears while the arena is a tile grid",
          detail:
            "The attack covers the platform. Levitation from a glowing tile is the safe state; in later repeats, find a glowing tile in the gap left by Arcane Sphere lines.",
          cues: ["raidwide", "lane"],
          castActionIds: [36176],
          castBar: {
            abilityName: "Thunderous Breath",
            sourceIds: ["cgwiki", "icy-veins", "thonky", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "thonky", "bossmod"],
          },
        },
        {
          id: "freezing-dust-keep-moving",
          type: "mechanic",
          placement: "support",
          mechanicName: "Freezing Dust",
          command: "Keep moving until the countdown ends.",
          see: "Freezing Dust appears after the avalanche in the ice arena",
          detail:
            "Movement must continue for the full Freezing Up debuff; standing still leaves you Deep Frozen. In later repeats, keep moving while taking a safe gap between the ice-sphere lines.",
          cues: ["sequence", "lane"],
          castActionIds: [36177],
          castBar: {
            abilityName: "Freezing Dust",
            sourceIds: ["cgwiki", "icy-veins", "thonky", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "thonky", "bossmod"],
          },
        },
        {
          id: "ruinfall-towers-knockback",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ruinfall",
          command: "Tanks soak center; then move north.",
          see: "Two towers form in center; circles mark the south edge",
          detail:
            "Tanks mitigate and soak the shared center towers. Everyone else avoids them, then moves north before the north-to-south knockback so it cannot land them in the southern circles; knockback immunity also works.",
          cues: ["tankbuster", "knockback"],
          castActionIds: [36187, 36189, 39129],
          castBar: {
            abilityName: "Ruinfall",
            sourceIds: ["cgwiki", "icy-veins", "thonky", "bossmod"],
          },
          roleNotes: {
            tank: "Mitigate and share a center tower; do not leave it for the party.",
            healer: "Prepare mitigation and healing for the shared towers and knockback sequence.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "thonky", "bossmod"],
          },
        },
        {
          id: "ruin-foretold-beacons-stack",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ruin Foretold",
          command: "Kill Beacons; stay stacked for Calamitous Cry.",
          see: "Three Beacons appear and Ruinous Power begins rising",
          detail:
            "Defeat the Flame-kissed, Thunderous, and Glacial Beacons before the gauge reaches 100. Keep the party together on the marked player to split Calamitous Cry while moving through the alternating safe cone lanes.",
          cues: ["adds", "line-stack"],
          castActionIds: [38545, 36194],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "thonky", "bossmod"],
          },
        },
        {
          id: "eruption-keep-moving",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Eruption",
          command: "Keep moving out of the repeated circles.",
          see: "Red circles appear where random players were standing",
          detail:
            "Three sets are baited after the beacon phase, while Perpetual Conflagration continuously damages the party. Keep the group healthy and do not stop in a previously baited spot.",
          cues: ["spread", "sequence"],
          castActionIds: [36191],
          castBar: {
            abilityName: "Eruption",
            sourceIds: ["cgwiki", "icy-veins", "thonky", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "icy-veins", "thonky", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Worqor Lar Dor",
      url: "https://ffxiv.consolegameswiki.com/wiki/Worqor_Lar_Dor",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "Worqor Lar Dor Trial Guide",
      url: "https://www.icy-veins.com/ffxiv/worqor-lar-dor-trial-guide",
      kind: "article",
      author: "Lyra",
      revision: "2024-07-01",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "Worqor Lar Dor — Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/worqor-lar-dor",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: CFC 832 and Valigarmanda",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Worqor Lar Dor",
      url: "https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Dawntrail/Trial/T01Valigarmanda.cs",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
