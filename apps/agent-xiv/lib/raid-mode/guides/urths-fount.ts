import type { EncounterGuide } from "../types";

/**
 * Covers the level 50 Odin trial. Gungnir placement and removal are the highest-cost party check;
 * uncertain action IDs and arena geometry are deliberately omitted.
 */
export const URTHS_FOUNT_GUIDE = {
  schemaVersion: 3,
  id: "urths-fount-en-generated-1",
  dutyId: "cfc:82",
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
      id: "odin",
      order: 10,
      kind: "boss",
      name: "Odin",
      bossNameId: 887,
      watch: {
        enterWhen: [{ type: "target", names: ["Odin"], nameIds: [887] }],
      },
      cards: [
        {
          id: "gungnir-place-apart-kill-spears",
          type: "lead",
          placement: "lead",
          mechanicName: "Gungnir",
          command: "Put circles at edges; kill spears fast.",
          see: "Three players receive large red circles",
          detail:
            "Keep the drop circles apart and away from the party. Each spear left standing applies a raidwide Bleeding, while Hall of Sorrow lands as they drop.",
          cues: ["spread", "adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gameskinny"],
          },
        },
        {
          id: "sanngetall-mitigate-swap",
          type: "mechanic",
          placement: "support",
          mechanicName: "Sanngetall",
          command: "Mitigate; swap tanks if planned.",
          see: "Sanngetall appears on Odin's cast bar",
          detail:
            "This three-second cast is a heavy tank hit. Healers should prepare for it; an off-tank can Provoke immediately afterward and receive Shirk from the former main tank.",
          cues: ["tankbuster"],
          roleNotes: {
            tank: "Use mitigation. If swapping, Provoke after the hit; the former main tank Shirk immediately.",
            healer:
              "Keep the main tank ready for the hit and recover them before overlapping raid damage.",
          },
          castBar: {
            abilityName: "Sanngetall",
            sourceIds: ["cgwiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gameskinny"],
          },
        },
        {
          id: "shin-zantetsuken-finish",
          type: "mechanic",
          placement: "support",
          mechanicName: "Shin-Zantetsuken",
          command: "Use burst; defeat Odin before it resolves.",
          see: "Shin-Zantetsuken begins its long cast",
          detail:
            "This is the hard enrage: it begins around 15% HP or after six minutes. If it resolves, the party dies and the encounter resets.",
          cues: ["raidwide"],
          castBar: {
            abilityName: "Shin-Zantetsuken",
            sourceIds: ["cgwiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gameskinny"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Urth's Fount",
      url: "https://ffxiv.consolegameswiki.com/wiki/Urth%27s_Fount",
      kind: "wiki",
      revision: "oldid 1439670",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gameskinny",
      title: "FFXIV: Urth's Fount – Odin Primal Battle Guide",
      url: "https://www.gameskinny.com/tips/ffxiv-urths-fount-odin-primal-battle-guide/",
      kind: "article",
      author: "GabrielKross",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV datamining: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
