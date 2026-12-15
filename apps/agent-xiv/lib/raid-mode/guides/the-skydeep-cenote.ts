import type { EncounterGuide } from "../types";

/**
 * Identity and action IDs are checked against current game sheets and BossMod; mechanic priority
 * is synthesized from current guides.
 */
export const THE_SKYDEEP_CENOTE_GUIDE = {
  schemaVersion: 3,
  id: "the-skydeep-cenote-en-generated-1",
  dutyId: "cfc:829",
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
      id: "feather-ray",
      order: 10,
      kind: "boss",
      name: "Feather Ray",
      bossNameId: 12755,
      watch: {
        enterWhen: [{ type: "target", names: ["Feather Ray"], nameIds: [12755] }],
      },
      cards: [
        {
          id: "feather-ray-nuisance-cones",
          type: "lead",
          placement: "lead",
          mechanicName: "Troublesome Tail → Worrisome Wave",
          command: "Face away from everyone until your copied cone fires.",
          see: "A Nuisance countdown appears after the boss's cone",
          detail:
            "Troublesome Tail makes every player repeat Worrisome Wave when the countdown ends. Give the party empty space before the delayed cones fire.",
          cues: ["cleave", "sequence"],
          castActionIds: [36727, 36728, 36729],
          castBar: {
            abilityName: "Troublesome Tail",
            followupAbilityNames: ["Worrisome Wave"],
            sourceIds: ["cgwiki", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "feather-ray-rolling-current",
          type: "mechanic",
          placement: "support",
          mechanicName: "Bubble Bomb → Rolling Current",
          command: "Take the gap after the bubbles shift west.",
          see: "A current arrives from the east and moves the bubble grid",
          detail:
            "Pick an empty spot based on the bubbles' destination, not their starting positions; the shifted bubbles explode in point-blank circles.",
          cues: ["sequence", "spread"],
          castActionIds: [36735, 36737, 38185, 36738],
          castBar: {
            abilityName: "Bubble Bomb",
            followupAbilityNames: ["Rolling Current"],
            sourceIds: ["cgwiki", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "game8", "bossmod"],
          },
        },
      ],
    },
    {
      id: "firearms",
      order: 20,
      kind: "boss",
      name: "Firearms",
      bossNameId: 12888,
      watch: {
        enterWhen: [{ type: "target", names: ["Firearms"], nameIds: [12888] }],
      },
      cards: [
        {
          id: "firearms-reflected-laser",
          type: "lead",
          placement: "lead",
          mechanicName: "Thunderlight Burst",
          command: "Trace the laser; stand opposite its final yellow orb.",
          see: "A laser aims at blue mirrors and yellow corner orbs",
          detail:
            "The beam reflects through the mirrors before exploding at one orb. Later casts add reflections, so follow the full path and leave the final orb's large circle.",
          cues: ["lane", "sequence"],
          castActionIds: [39139, 36443, 38581, 38582, 38583, 38584, 36445],
          castBar: {
            abilityName: "Thunderlight Burst",
            sourceIds: ["cgwiki", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "game8", "bossmod"],
          },
        },
        {
          id: "firearms-artillery-safe-tile",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ancient Artillery → Emergent Artillery",
          command: "Stand in the tile the arrow glyphs do not cover.",
          see: "Orange arrow glyphs light up arena tiles",
          detail:
            "The glyphs expand and explode along their indicated lines. In the later version, leave the glyphs' safe tile promptly to spread for the follow-up markers.",
          cues: ["lane", "spread"],
          castActionIds: [36442, 39000, 38660, 38661, 38662, 38663, 36450],
          castBar: {
            abilityName: "Ancient Artillery",
            followupAbilityNames: ["Emergent Artillery"],
            sourceIds: ["cgwiki", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "game8", "bossmod"],
          },
        },
      ],
    },
    {
      id: "maulskull",
      order: 30,
      kind: "boss",
      name: "Maulskull",
      bossNameId: 12728,
      watch: {
        enterWhen: [{ type: "target", names: ["Maulskull"], nameIds: [12728] }],
      },
      cards: [
        {
          id: "maulskull-knockback-followup",
          type: "lead",
          placement: "lead",
          mechanicName: "Skullcrush / Ringing Blows",
          command: "Set up close to be knocked into the next safe half.",
          see: "A blue knockback circle appears before a spread or glowing fists",
          detail:
            "Do not stand in the circle. Aim the long knockback diagonally inward, then spread after Skullcrush or cross into the first cleave's safe half during Ringing Blows. Falling from the arena is lethal.",
          cues: ["knockback", "sequence"],
          castActionIds: [36675, 36676, 36677, 36694, 36695, 36666, 36667],
          castBar: {
            abilityName: "Skullcrush",
            alternateAbilityNames: ["Ringing Blows"],
            sourceIds: ["cgwiki", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "game8", "bossmod"],
          },
        },
        {
          id: "maulskull-stonecarver",
          type: "mechanic",
          placement: "support",
          mechanicName: "Stonecarver",
          command: "Start by the second glowing fist; cross after the first cleave.",
          see: "One fist glows, then the other, before two half-room cleaves",
          detail:
            "The fists resolve in the order they glow. Waiting on the second fist's side lets you cross into the first hit's safe half for the second cleave.",
          cues: ["cleave", "sequence"],
          castActionIds: [36668, 36669, 36670, 36671, 36672, 36673],
          castBar: {
            abilityName: "Stonecarver",
            sourceIds: ["cgwiki", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "game8", "bossmod"],
          },
        },
        {
          id: "maulskull-colossal-impact",
          type: "mechanic",
          placement: "support",
          mechanicName: "Colossal Impact",
          command: "Get knocked toward the opposite corner, then stack or spread.",
          see: "A blue circle spawns by a corner with a stack or spread marker",
          detail:
            "Stand close enough to the circle to land safely in the opposite corner. Stay together for Building Heat; separate after the later Destructive Heat version.",
          cues: ["knockback", "stack"],
          castActionIds: [36704, 36705, 36706, 36707, 36709, 36710],
          castBar: {
            abilityName: "Colossal Impact",
            sourceIds: ["cgwiki", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "game8", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: The Skydeep Cenote",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/4e74d65ff1b/",
      kind: "official",
      author: "Square Enix",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Skydeep Cenote",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Skydeep_Cenote",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Skydeep Cenote - Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-skydeep-cenote",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game8",
      title: "The Skydeep Cenote Dungeon Guide",
      url: "https://game8.co/games/Final-Fantasy-XIV/archives/464232",
      kind: "article",
      author: "Game8",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod The Skydeep Cenote modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Dawntrail/Dungeon/D03SkydeepCenote",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
