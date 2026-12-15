import type { EncounterGuide } from "../types";

/**
 * Covers normal-mode Sigmascape V3.0. The Guardian's monitor-driven program mechanics are
 * prioritized over its routine damage.
 */
export const SIGMASCAPE_V3_GUIDE = {
  schemaVersion: 3,
  id: "sigmascape-v3-en-generated-1",
  dutyId: "cfc:288",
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
      id: "guardian",
      order: 10,
      kind: "boss",
      name: "Guardian",
      bossNameId: 7107,
      watch: {
        enterWhen: [{ type: "target", names: ["Guardian"], nameIds: [7107] }],
      },
      cards: [
        {
          id: "monitor-program",
          type: "mechanic",
          placement: "support",
          mechanicName: "Load / Run Program",
          command: "Read the north monitors; react to the loaded program.",
          see: "The north screens show the current and next enemy program",
          detail:
            "The loaded image determines the next program's mechanic. Do not treat Run Program as generic add damage: Ultros, Air Force, Dadaluma, and Bibliotaph each require a different response.",
          cues: ["sequence", "adds"],
          castActionIds: [10076, 10095],
          castBar: {
            abilityName: "Load",
            followupAbilityNames: ["Run Program"],
            sourceIds: ["pocket-guide", "gamer-escape", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "seagm", "forum", "game-data"],
          },
        },
        {
          id: "bomb-deployment-wire",
          type: "lead",
          placement: "lead",
          mechanicName: "Bomb Deployment",
          command: "Defuse each bomb on the wire that lights up.",
          see: "Two bombs appear with red and blue wire circles",
          detail:
            "After the wire color lights, one player steps into that matching side of each bomb. The color is the cue; do not guess from the bomb's position.",
          cues: ["sequence"],
          castActionIds: [10082],
          castBar: {
            abilityName: "Bomb Deployment",
            sourceIds: ["seagm", "consolegameswiki", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["seagm", "consolegameswiki", "game-data"],
          },
        },
        {
          id: "bibliotaph-circles",
          type: "mechanic",
          placement: "support",
          mechanicName: "Bibliotaph: Demon Simulation",
          command: "Fill the summoning circles before the adds spawn.",
          see: "Bibliotaph is loaded and green circles appear at the arena edge",
          detail:
            "Split into small groups and run through the circles to seal them. An unfilled circle creates an add, turning the program into an avoidable recovery problem.",
          cues: ["adds", "sequence"],
          castActionIds: [10066],
          castBar: {
            abilityName: "Demon Simulation",
            sourceIds: ["seagm", "consolegameswiki", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["seagm", "consolegameswiki", "game-data"],
          },
        },
        {
          id: "dadaluma-shockwave",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Dadaluma: Shockwave",
          command: "Leave knockback room; avoid the arena barrier.",
          see: "Dadaluma's program is active and Guardian casts Shockwave",
          detail:
            "Shockwave throws the party away from Guardian. Keep the boss away from an edge so the knockback does not send players into the barrier, which damages and paralyzes them.",
          cues: ["knockback"],
          castActionIds: [10086],
          castBar: {
            abilityName: "Shockwave",
            sourceIds: ["pocket-guide", "seagm", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "seagm", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Patch 4.2 Notes",
      url: "https://na.finalfantasyxiv.com/lodestone/topics/detail/0004e37e08808a84652bcbf942f8ac40cfea7e12/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 4.2",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pocket-guide",
      title: "Omega: Sigmascape V3.0 (Normal)",
      url: "https://ffxiv.guide/sb/o7",
      kind: "article",
      author: "FFXIV Pocket Guide",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-escape",
      title: "Sigmascape V3.0",
      url: "https://ffxiv.gamerescape.com/wiki/Sigmascape_V3.0",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "consolegameswiki",
      title: "Sigmascape V3.0",
      url: "https://ffxiv.consolegameswiki.com/wiki/Sigmascape_V3.0",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "seagm",
      title: "FFXIV: Sigmascape V3.0 Normal Text Guide",
      url: "https://news.seagm.com/ffxiv-sigmascape-v3-0-normal-text-guide/",
      kind: "article",
      author: "Yong Chi Winn",
      revision: "2018-02-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "forum",
      title: "Dancing Mad - Some Quick Tips For Sigmascape Normal",
      url: "https://forum.square-enix.com/ffxiv/threads/357801",
      kind: "community",
      author: "Square Enix Forum contributors",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
