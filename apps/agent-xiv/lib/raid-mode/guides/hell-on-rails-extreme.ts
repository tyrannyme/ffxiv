import type { EncounterGuide } from "../types";

/**
 * Covers the Extreme, level synced. Doomtrain stays the stable target as the arena advances
 * through train cars, so tracking intentionally uses one boss surface rather than unverified
 * car/objective signals.
 */
export const HELL_ON_RAILS_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "hell-on-rails-extreme-en-generated-1",
  dutyId: "cfc:1077",
  locale: "en",
  variant: "synced-extreme",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
  },
  sections: [
    {
      id: "doomtrain-extreme",
      order: 10,
      kind: "boss",
      name: "Doomtrain",
      bossNameId: 14284,
      watch: {
        enterWhen: [{ type: "target", names: ["Doomtrain"], nameIds: [14284] }],
      },
      cards: [
        {
          id: "overdraught-store-and-resolve",
          type: "lead",
          placement: "lead",
          mechanicName: "Dead Man's Overdraught",
          command: "Four orbs: pair up. Eight orbs: spread.",
          see: "Four or eight lightning orbs gather around Doomtrain",
          detail:
            "The orbs store a delayed hit that resolves after Express or Windpipe. Keep the stored pattern in mind while solving its forced movement: Plasma spreads; Hyperexplosive Plasma makes four two-player partner stacks.",
          cues: ["spread", "stack"],
          castBar: {
            abilityName: "Dead Man's Overdraught",
            sourceIds: ["icy-veins", "thaliak"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "thaliak", "bossmod"],
          },
        },
        {
          id: "express-windpipe-lanes",
          type: "mechanic",
          placement: "support",
          mechanicName: "Dead Man's Express / Windpipe",
          command: "Use a safe lane; start back for Windpipe.",
          see: "Express knockback or Windpipe draw-in with Levin Signal lanes",
          detail:
            "Both resolve the stored orb mechanic immediately after their lane attack. Express knocks back through the car; Windpipe pulls inward, then Blastpipe kills the front. For Windpipe, begin far enough back to avoid the front rectangle after the pull.",
          cues: ["lane", "knockback"],
          castBar: {
            abilityName: "Dead Man's Express",
            alternateAbilityNames: ["Dead Man's Windpipe"],
            sourceIds: ["thaliak", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "thaliak", "bossmod"],
          },
        },
        {
          id: "turret-crossing-box-cover",
          type: "mechanic",
          placement: "support",
          mechanicName: "Turret Crossing",
          command: "Hide behind a solid box from the lit turrets.",
          see: "Turrets on one side light up before firing across",
          detail:
            "Only solid boxes block the turret lasers; the lightning hazard barriers do not. Continue to resolve the stored pattern, then use a box against the side about to fire.",
          cues: ["lane"],
          castBar: {
            abilityName: "Turret Crossing",
            sourceIds: ["icy-veins", "thaliak", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "thaliak", "bossmod"],
          },
        },
        {
          id: "aether-intermission-horn",
          type: "mechanic",
          placement: "support",
          mechanicName: "Aether intermission",
          command: "Burn Aether; tanks aim cones out, then stack or spread.",
          see: "The circular Aether arena, horn sounds, and two or three smoke puffs",
          detail:
            "Defeat Aether before the duty gauge reaches 100. A horn precedes the Ghost Train's tank cones: tanks take them left and right of the ground train and face them away. Two smoke puffs means light-party stacks; three means non-tank spreads.",
          cues: ["adds", "cleave"],
          roleNotes: {
            tank: "Take one cone on each side of the ground train and point it away.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "thaliak", "bossmod"],
          },
        },
        {
          id: "arcane-revelation-hands",
          type: "mechanic",
          placement: "support",
          mechanicName: "Arcane Revelation",
          command: "Move to the safe side when the hands crackle.",
          see: "The circle moves around its diamond and Doomtrain's hands crackle",
          detail:
            "Each crackle is the final move before the circle explodes at its current position. Move the two Designated Conductor groups to that safe side, keeping the marked tank and healer with their assigned group for their simultaneous stack hit.",
          cues: ["sequence", "stack"],
          castBar: {
            abilityName: "Arcane Revelation",
            sourceIds: ["icy-veins", "console-games-wiki", "thaliak", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "thaliak", "bossmod"],
          },
        },
        {
          id: "derailment-siege-then-derail",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Derailment Siege / Derail",
          command: "Soak every tower, then take the rear teleporter.",
          see: "Successive shared towers, followed by Derail",
          detail:
            "Stack the party in each tower and heal through the repeated hits. Derail destroys the current car: immediately use the teleporter at its rear rather than remaining on the collapsing car.",
          cues: ["stack", "sequence"],
          castBar: {
            abilityName: "Derailment Siege",
            followupAbilityNames: ["Derail"],
            sourceIds: ["icy-veins", "thaliak", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "thaliak", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "icy-veins",
      title: "Hell on Rails (Extreme) Trial Guide",
      url: "https://www.icy-veins.com/ffxiv/hell-on-rails-extreme-trial-guide",
      kind: "article",
      author: "Lyra",
      revision: "2025-12-19",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "console-games-wiki",
      title: "Hell on Rails (Extreme)",
      url: "https://ffxiv.consolegameswiki.com/wiki/Hell_on_Rails_%28Extreme%29",
      kind: "wiki",
      revision: "oldid 1488015",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thaliak",
      title: "Hell on Rails (Extreme)",
      url: "https://thaliak.com/extremes/hell-on-rails/",
      kind: "community",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod Ex7Doomtrain encounter module",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Dawntrail/Extreme/Ex7Doomtrain",
      kind: "code",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
