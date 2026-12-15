import type { EncounterGuide } from "../types";

/** Covers the normal mode. */
export const EDENS_PROMISE_ETERNITY_GUIDE = {
  schemaVersion: 3,
  id: "edens-promise-eternity-en-generated-1",
  dutyId: "cfc:758",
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
      id: "edens-promise",
      order: 1,
      kind: "boss",
      name: "Eden's Promise",
      bossNameId: 9813,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Eden's Promise"],
            nameIds: [9813],
          },
        ],
      },
      cards: [
        {
          id: "cast-primal-tether",
          type: "lead",
          placement: "lead",
          mechanicName: "Cast",
          command: "Read the tethered primal; take its safe spot before it resolves.",
          see: "A colored primal crystal tethers to Eden's Promise",
          detail:
            "Leviathan: center. Garuda: intercardinal. Ramuh: move out. Ifrit: stand at the boss's left or right. The tether, not a fixed rotation, tells you the upcoming attack.",
          cues: ["sequence", "cleave"],
          castBar: {
            abilityName: "Cast",
            sourceIds: ["cgwiki", "hungrychad", "gamepur"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "hungrychad", "gamepur"],
          },
        },
        {
          id: "formless-judgment-tanks",
          type: "mechanic",
          placement: "support",
          mechanicName: "Formless Judgment",
          command: "Tanks mitigate your marked hit; do not stack them together.",
          see: "Large red arrows mark both tanks",
          detail: "This is a pair of heavy tankbusters rather than a shared party mechanic.",
          cues: ["tankbuster"],
          roleNotes: {
            tank: "Use a personal defensive cooldown for your marked hit.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "hungrychad", "gamepur"],
          },
        },
        {
          id: "memory-platform-knockbacks",
          type: "mechanic",
          placement: "support",
          mechanicName: "Memory platforms",
          command: "Stand toward the knockback origin; use immunity if needed.",
          see: "A side or center push telegraph appears on a memory platform",
          detail:
            "The second platform pushes from a side, then the third pushes from center. Position to avoid the edge; killing the spawned adds is secondary to surviving the telegraph.",
          cues: ["knockback", "adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "hungrychad", "gamepur"],
          },
        },
        {
          id: "stock-release-memory",
          type: "mechanic",
          placement: "support",
          mechanicName: "Stock / Release",
          command: "Remember both stocked primals; solve both attacks together on Release.",
          see: "Eden's Promise tethers to two primal crystals, then later begins Release",
          detail:
            "The stored attacks overlap when released. Reuse the tether rules: Leviathan means center, Garuda intercardinals, Ramuh out, and Ifrit at the boss's sides.",
          cues: ["sequence", "cleave"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "hungrychad", "gamepur"],
          },
        },
        {
          id: "diamond-dust-spread-stack",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Junction Shiva",
          command: "Spread before Diamond Dust, then stack on the marked player.",
          see: "Shiva is junctioned and Diamond Dust begins",
          detail:
            "Diamond Dust covers the floor in ice while spread markers resolve; a shared stack marker follows. Minimize movement on the ice so you do not slide off the platform.",
          cues: ["spread", "stack"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "hungrychad", "gamepur"],
          },
        },
        {
          id: "junction-titan-bombs",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Junction Titan",
          command: "Start by the second small-bomb set, then rotate into the first.",
          see: "Titan is junctioned and large and small boulders appear",
          detail:
            "Keep away from the large boulders. Watch the two small-bomb waves: stand at the later wave's location, then move into the first wave's cleared space.",
          cues: ["sequence", "proximity"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "hungrychad", "gamepur"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Eden's Promise: Eternity",
      url: "https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Promise%3A_Eternity",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "hungrychad",
      title: "Eden's Promise: Eternity (Normal) E12 Guide",
      url: "https://www.hungrychad.com/2020/12/final-fantasy-xiv-edens-promise-eternity-e12-guide.html",
      kind: "article",
      author: "Chad",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamepur",
      title: "How to beat Eden's Promise: Eternity (Normal)",
      url: "https://www.gamepur.com/guides/how-to-beat-edens-promise-eternity-normal-in-final-fantasy-xiv",
      kind: "article",
      author: "Chanel Ferguson",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV Data Mining: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivdev/FFXIV-Datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
