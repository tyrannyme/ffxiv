import type { EncounterGuide } from "../types";

/** Covers the Extreme, level synced. Target and phase IDs still need live verification. */
export const THE_CLOUD_DECK_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "the-cloud-deck-extreme-en-generated-1",
  dutyId: "cfc:782",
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
      id: "diamond-weapon-extreme",
      order: 10,
      kind: "boss",
      name: "The Diamond Weapon",
      watch: {
        enterWhen: [{ type: "target", names: ["the Diamond Weapon"] }],
      },
      cards: [
        {
          id: "flood-ray-number-order",
          type: "lead",
          placement: "lead",
          mechanicName: "Flood Ray",
          command: "Split odds blue and evens red; resolve your number.",
          see: "Every player receives a 1–8 number marker",
          detail:
            "Numbers 1–4 take boss-side corners; 5–8 wait in the middle. After your cone, swap with the player four numbers above or below you (1↔5, 2↔6, 3↔7, 4↔8).",
          cues: ["sequence", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["akhmorning", "cgwiki"],
          },
        },
        {
          id: "light-parties-stay-split",
          type: "duty-note",
          placement: "support",
          when: "Before Diamond Rain and platform mechanics",
          severity: "wipe-risk",
          command: "Assign two light parties and platform priorities.",
          see: "Two platforms and active teleporters",
          detail:
            "Keep four players per platform for Diamond Rain. A teleport applies a 20-second lockout, so only the group without it can make the next planned swap.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["akhmorning", "cgwiki"],
          },
        },
        {
          id: "adamant-purge-leave-claw-side",
          type: "mechanic",
          placement: "support",
          mechanicName: "Adamant Purge",
          command: "Teleport off the side with the burning claw.",
          see: "One hand shows three thin afterburner flames",
          detail:
            "That platform is cleaved. Then read the weapon: a chest cannon means stack for Diamond Flash; opened shoulders mean spread for Homing Laser.",
          cues: ["cleave", "sequence"],
          castBar: {
            abilityName: "Adamant Purge",
            sourceIds: ["akhmorning", "cgwiki", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["akhmorning", "cgwiki", "game-data"],
          },
        },
        {
          id: "photon-burst-tanks-isolate",
          type: "mechanic",
          placement: "support",
          mechanicName: "Photon Burst",
          command: "Tanks separate; everyone else stay far from them.",
          see: "Flare markers appear on the top two enmity players",
          detail:
            "These are high-falloff tankbusters. Tanks mitigate and keep their line-cleave autos away from the party.",
          cues: ["tankbuster", "spread"],
          roleNotes: {
            tank: "Maintain the top two enmity positions and mitigate the flare.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["akhmorning", "cgwiki"],
          },
        },
        {
          id: "bits-knockback-then-bane",
          type: "mechanic",
          placement: "support",
          mechanicName: "Articulated Bits and Airship's Bane",
          command: "Get knocked away from your Bit; save teleport.",
          see: "A Bit tethers to you and blue knockback circles appear",
          detail:
            "If your Bit is on your platform, use the knockback to cross; otherwise travel along your platform. Immediately teleport off the platform Diamond Weapon marks to destroy.",
          cues: ["knockback", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["akhmorning", "cgwiki"],
          },
        },
        {
          id: "diamond-shrapnel-then-spheres",
          type: "mechanic",
          placement: "support",
          mechanicName: "Diamond Shrapnel and Adamant Sphere",
          command: "Bait at the edge, cross, then soak one tower.",
          see: "Everyone gets chasing circles while Bits cover half a platform",
          detail:
            "Place the first circles at the outer edge, use a clear teleporter, and avoid the Bits' beams. When the towers appear, every living player takes one.",
          cues: ["sequence", "proximity"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["akhmorning", "cgwiki"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "akhmorning",
      title: "Diamond Weapon (Ex) | The Cloud Deck (Extreme) Guide",
      url: "https://www.akhmorning.com/raids/diamond-weapon/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Cloud Deck (Extreme)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Cloud_Deck_%28Extreme%29",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: CFC 782 and Diamond Weapon actions",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
