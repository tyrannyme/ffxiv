import type { EncounterGuide } from "../types";

/** Reaction-first guide for the level 44 story trial, not its Hard or Extreme variants. */
export const THE_HOWLING_EYE_GUIDE = {
  schemaVersion: 3,
  id: "the-howling-eye-en-generated-1",
  dutyId: "cfc:58",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T11:20:02.000Z",
  tracking: {
    mode: "single-boss",
  },
  sections: [
    {
      id: "garuda",
      order: 10,
      kind: "boss",
      name: "Garuda",
      bossNameId: 1644,
      watch: {
        enterWhen: [{ type: "target", names: ["Garuda"], nameIds: [1644] }],
      },
      cards: [
        {
          id: "razor-plumes-save-monoliths",
          type: "lead",
          placement: "lead",
          mechanicName: "Razor Plumes",
          command: "Kill Razor Plumes before they reach the rocks.",
          see: "Razor Plumes appear and fly toward the stone rocks",
          detail:
            "The rocks are cover for Mistral Song and reduce the damage you take from Aerial Blast. Keep Garuda and spread damage away from them too.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "final-fantasy-insider", "bossmod"],
          },
        },
        {
          id: "mistral-song-use-cover",
          type: "mechanic",
          placement: "support",
          mechanicName: "Mistral Song",
          command: "Hide behind a remaining rock.",
          see: "Garuda vanishes, then reappears at one side of the arena",
          detail:
            "Use the stones as line-of-sight cover for the first Song. Once Aerial Blast has destroyed them, move to Garuda's side or behind her instead.",
          cues: ["cleave"],
          castActionIds: [660, 667],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "bossmod"],
          },
        },
        {
          id: "slipstream-leave-front",
          type: "mechanic",
          placement: "support",
          mechanicName: "Slipstream",
          command: "Sidestep or interrupt Slipstream.",
          see: "Garuda begins casting Slipstream toward her front",
          detail:
            "The frontal attack stuns players it hits. Tanks should keep Garuda facing away from the party so one dodge protects everyone else.",
          cues: ["cleave"],
          castActionIds: [659],
          castBar: {
            abilityName: "Slipstream",
            sourceIds: ["thonky", "bossmod"],
          },
          roleNotes: {
            tank: "Face Garuda away from the party and interrupt when your kit allows.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "final-fantasy-insider", "bossmod"],
          },
        },
        {
          id: "eye-of-the-storm-stay-center",
          type: "mechanic",
          placement: "support",
          mechanicName: "Eye of the Storm",
          command: "Stay in the center; avoid the purple edge.",
          see: "A purple swirl surrounds the arena after Aerial Blast",
          detail:
            "The outer wind damages players. The rocks are gone, so use Garuda's sides or back for later Mistral Songs without entering the storm.",
          cues: ["donut"],
          castActionIds: [664],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "final-fantasy-insider", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "thonky",
      title: "The Howling Eye — Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-howling-eye",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T11:20:02.000Z",
    },
    {
      id: "final-fantasy-insider",
      title: "Garuda FFXIV Guide",
      url: "https://finalfaninsider.com/game-guides/garuda-ffxiv-guide/",
      kind: "article",
      author: "Candela Maldonado",
      retrievedAt: "2026-08-09T11:20:02.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Howling Eye",
      url: "https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Trial/T03GarudaN/T03GarudaN.cs",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T11:20:02.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: CFC 58, BNpcName 1644, and Garuda actions",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T11:20:02.000Z",
    },
  ],
} as const satisfies EncounterGuide;
