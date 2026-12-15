import type { EncounterGuide } from "../types";

/**
 * Covers normal-mode Sigmascape V4.0 (O8N). Kefka's question-mark reversal is the
 * highest-consequence reaction cue; phase and geometry tracking remain deliberately omitted until
 * they are checked in the game.
 */
export const SIGMASCAPE_V4_GUIDE = {
  schemaVersion: 3,
  id: "sigmascape-v4-en-generated-1",
  dutyId: "cfc:289",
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
      id: "kefka",
      order: 10,
      kind: "boss",
      name: "Kefka",
      bossNameId: 7131,
      watch: {
        enterWhen: [{ type: "target", names: ["Kefka"], nameIds: [7131] }],
      },
      cards: [
        {
          id: "question-mark-telegraphs",
          type: "lead",
          placement: "lead",
          mechanicName: "Blizzard Blitz / Thrumming Thunder",
          command: "Question marks: stand in. Solid purple: dodge.",
          see: "The circular or line telegraphs and Kefka's floating orbs show ???",
          detail:
            "Kefka reverses the marked danger only when the telegraphs and orbs carry question marks. For a normal Blizzard Blitz, take the safe side of the circle or donut; for normal Thrumming Thunder, stand between the lines.",
          cues: ["donut", "lane"],
          castActionIds: [10435, 10442],
          castBar: {
            abilityName: "Blizzard Blitz",
            alternateAbilityNames: ["Thrumming Thunder"],
            sourceIds: ["consolegameswiki", "seagm", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "seagm", "square-enix-forum", "game-data"],
          },
        },
        {
          id: "graven-image-statue",
          type: "mechanic",
          placement: "support",
          mechanicName: "Graven Image",
          command: "Read the statue; solve its tell while dodging Kefka.",
          see: "“Power builds in the graven image...” appears as Kefka casts Graven Image",
          detail:
            "At the bottom tier, move toward the side with the first blue orb for its knockback. At the middle tier, stand on the half without the colored orb. At the top tier, look away from a purple eye, but look at a yellow ??? eye.",
          cues: ["knockback", "sequence"],
          castActionIds: [10455],
          castBar: {
            abilityName: "Graven Image",
            sourceIds: ["consolegameswiki", "seagm", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "seagm", "square-enix-forum", "game-data"],
          },
        },
        {
          id: "timely-teleport",
          type: "mechanic",
          placement: "support",
          mechanicName: "Timely Teleport",
          command: "Go behind the destination; step inward for Aero Assault.",
          see: "Kefka and an empty edge marker are enclosed by black-and-white circles",
          detail:
            "Move behind Kefka's destination before he appears to avoid the immediate frontal cone. If he instead begins casting Aero Assault, move between him and the arena center so its knockback cannot send you off the platform.",
          cues: ["cleave", "knockback"],
          castActionIds: [10451, 10454],
          castBar: {
            abilityName: "Timely Teleport",
            followupAbilityNames: ["Aero Assault"],
            sourceIds: ["consolegameswiki", "seagm", "square-enix-forum", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "seagm", "square-enix-forum", "game-data"],
          },
        },
        {
          id: "hyperdrive-tankbuster",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Hyperdrive",
          command: "Tank: mitigate Hyperdrive on the primary target.",
          see: "Kefka starts casting Hyperdrive on his primary target",
          detail:
            "Use personal mitigation; the rest of the party has no special positioning job for it.",
          cues: ["tankbuster"],
          castActionIds: [10472],
          castBar: {
            abilityName: "Hyperdrive",
            sourceIds: ["consolegameswiki", "seagm", "game-data"],
          },
          roleNotes: {
            tank: "Use a defensive cooldown for each Hyperdrive.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["consolegameswiki", "seagm", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "consolegameswiki",
      title: "Sigmascape V4.0",
      url: "https://ffxiv.consolegameswiki.com/wiki/Sigmascape_V4.0",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "seagm",
      title: "FFXIV: Sigmascape V4.0 Normal Text Guide",
      url: "https://news.seagm.com/ffxiv-sigmascape-v4-0-normal-text-guide/",
      kind: "article",
      author: "Yong Chi Winn",
      revision: "2018-02-13",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "square-enix-forum",
      title: "Dancing Mad - Some Quick Tips For Sigmascape Normal (SPOILERS)",
      url: "https://forum.square-enix.com/ffxiv/threads/357801-Dancing-Mad-Some-Quick-Tips-For-Sigmascape-Normal-%28SPOILERS%29",
      kind: "community",
      author: "KageTokage",
      revision: "2018-02-02",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, TerritoryType, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
