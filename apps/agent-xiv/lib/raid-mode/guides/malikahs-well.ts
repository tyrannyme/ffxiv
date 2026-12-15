import type { EncounterGuide } from "../types";

/**
 * Identity and action geometry are verified against current game sheets and BossMod; reaction
 * priority is corroborated by guides.
 */
export const MALIKAHS_WELL_GUIDE = {
  schemaVersion: 3,
  id: "malikahs-well-en-generated-1",
  dutyId: "cfc:656",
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
      id: "greater-armadillo",
      order: 10,
      kind: "boss",
      name: "Greater Armadillo",
      bossNameId: 8252,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["greater armadillo"],
            nameIds: [8252],
          },
        ],
      },
      cards: [
        {
          id: "armadillo-flail-smash-earthshake",
          type: "lead",
          placement: "lead",
          mechanicName: "Flail Smash → Earthshake",
          command: "Run to the rim, then sprint into the center",
          see: "A proximity marker appears in the arena center",
          detail:
            "Flail Smash hurts less at the edge, but its follow-up donut covers the outer arena. Move back inside before Earthshake resolves.",
          cues: ["proximity", "donut"],
          castActionIds: [15593, 15929],
          castBar: {
            abilityName: "Flail Smash",
            followupAbilityNames: ["Earthshake"],
            sourceIds: ["thonky", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "armadillo-head-toss-right-round",
          type: "mechanic",
          placement: "support",
          mechanicName: "Head Toss → Right Round",
          command: "Stack, then move away from the boss",
          see: "A party stack marker appears, then the boss begins a close spin",
          detail:
            "Right Round is an untelegraphed point-blank knockback immediately after the stack resolves.",
          cues: ["stack", "knockback"],
          castActionIds: [15590, 15591, 15592],
          castBar: {
            abilityName: "Head Toss",
            followupAbilityNames: ["Right Round"],
            sourceIds: ["thonky", "bossmod"],
          },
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
      id: "amphibious-talos",
      order: 20,
      kind: "boss",
      name: "Amphibious Talos",
      bossNameId: 8250,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["amphibious Talos"],
            nameIds: [8250],
          },
        ],
      },
      cards: [
        {
          id: "talos-geysers-knockback",
          type: "lead",
          placement: "lead",
          mechanicName: "Wellbore → High Pressure",
          command: "Stand between geysers before the knockback",
          see: "Wellbore leaves four persistent waterspouts around the arena",
          detail:
            "High Pressure pushes everyone away from Talos. Use a clear lane between geysers, or cancel the push with Arm's Length or Surecast.",
          cues: ["knockback", "poison"],
          castActionIds: [15597, 15596],
          castBar: {
            abilityName: "Wellbore",
            followupAbilityNames: ["High Pressure"],
            sourceIds: ["thonky", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "talos-swift-spill",
          type: "mechanic",
          placement: "support",
          mechanicName: "Swift Spill",
          command: "Follow behind Talos as the cone rotates",
          see: "A clockwise or counterclockwise rotation indicator appears",
          detail:
            "The repeated cone attacks knock players back. Keep rotating through the safe space without stepping into the remaining waterspouts.",
          cues: ["sequence", "knockback"],
          castActionIds: [15599, 15600],
          castBar: {
            abilityName: "Swift Spill",
            sourceIds: ["thonky", "bossmod"],
          },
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
      id: "storge",
      order: 30,
      kind: "boss",
      name: "Storge",
      bossNameId: 8249,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Storge"],
            nameIds: [8249],
          },
        ],
      },
      cards: [
        {
          id: "storge-censure-nail-sequence",
          type: "lead",
          placement: "lead",
          mechanicName: "Censure",
          command: "Follow the active nail; use its matching safe spot",
          see: "Rhapsodic Nails light up one at a time after Crystal Nail",
          detail:
            "Each nail repeats Storge's last pattern clockwise, then Storge repeats it. For Breaking Wheel, stand inside its ring; for Heretic's Fork, stand diagonal to its square.",
          cues: ["sequence", "adds"],
          castActionIds: [15927, 15608],
          castBar: {
            abilityName: "Censure",
            sourceIds: ["thonky", "bossmod"],
          },
          trust: {
            facts: "corroborated",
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
      title: "Malikah's Well",
      url: "https://ffxiv.consolegameswiki.com/wiki/Malikah%27s_Well",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "Malikah's Well — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/malikahs-well",
      kind: "article",
      author: "Thonky",
      revision: "2022-10-12",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Malikah's Well modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Shadowbringers/Dungeon/D04MalikahsWell",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
