import type { EncounterGuide } from "../types";

/**
 * Covers the level 70 story trial. It deliberately favors the add check, dance-facing check, and
 * transformed-platform movement over routine damage and telegraphed attacks.
 */
export const HELLS_KIER_GUIDE = {
  schemaVersion: 3,
  id: "hells-kier-en-generated-1",
  dutyId: "cfc:596",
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
      id: "suzaku",
      order: 10,
      kind: "boss",
      name: "Suzaku",
      bossNameId: 7702,
      watch: {
        enterWhen: [{ type: "target", names: ["Suzaku"], nameIds: [7702] }],
      },
      cards: [
        {
          id: "suzaku-scarlet-ladies",
          type: "lead",
          placement: "lead",
          mechanicName: "Phoenix Down → Scarlet Ladies",
          command: "Kill every revived Scarlet Lady immediately.",
          see: "Phoenix Down leaves plumes on the platform and phoenixes revive",
          detail:
            "Keep the revived birds together when practical and use area damage. A surviving Scarlet Lady casts Ashes to Ashes, a likely wipe; avoid letting Phoenix Down revive or strengthen another corpse.",
          cues: ["adds", "sequence"],
          castActionIds: [12836, 12834],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "final-fantasy-insider", "game-data"],
          },
        },
        {
          id: "suzaku-dance-orbs",
          type: "mechanic",
          placement: "support",
          mechanicName: "Eternal Flame dance",
          command: "Face each arrow before its orb reaches you.",
          see: "You stand in a floor circle with an arrow and incoming orb",
          detail:
            "Turn your character, not just the camera, for every orb. Misses add to Suzaku's Scarlet Melody gauge, making the following Scarlet Fever raidwide much more dangerous.",
          cues: ["sequence", "raidwide"],
          castActionIds: [12834, 12844],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "final-fantasy-insider", "game-data"],
          },
        },
        {
          id: "suzaku-phoenix-says",
          type: "mechanic",
          placement: "support",
          mechanicName: "Phoenix Says",
          command: "Wait beside the next tile; step in after it erupts.",
          see: "A phoenix flies toward a rune on the transformed platform",
          detail:
            "The matching section explodes when the phoenix reaches its rune. Do not stand on that section early; use it as the safe spot immediately after the eruption, and remember the central hole and outer edge can both kill.",
          cues: ["sequence", "lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "final-fantasy-insider"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Hells' Kier",
      url: "https://ffxiv.consolegameswiki.com/wiki/Hells%27_Kier",
      kind: "wiki",
      revision: "retrieved-2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "final-fantasy-insider",
      title: "Suzaku FFXIV Guide",
      url: "https://finalfaninsider.com/game-guides/suzaku-ffxiv-guide/",
      kind: "article",
      author: "Candela Maldonado",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV datamining: ContentFinderCondition, BNpcName, and Action sheets",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
