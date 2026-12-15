import type { EncounterGuide } from "../types";

/**
 * Duty and Warrior of Light identities are verified from local game sheets; mechanic priorities
 * are corroborated by normal-mode practitioner guides.
 */
export const THE_SEAT_OF_SACRIFICE_GUIDE = {
  schemaVersion: 3,
  id: "the-seat-of-sacrifice-en-generated-1",
  dutyId: "cfc:738",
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
      id: "warrior-of-light",
      order: 10,
      kind: "boss",
      name: "Warrior of Light",
      bossNameId: 9462,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Warrior of Light"],
            nameIds: [9462],
          },
        ],
      },
      cards: [
        {
          id: "terror-unleashed",
          type: "lead",
          placement: "lead",
          mechanicName: "Terror Unleashed",
          command: "Get every player to full HP before the doom expires",
          see: "The party is dropped to 1 HP and gains True Walking Dead",
          detail:
            "This is a full-heal check, not ordinary raid damage. Players still carrying the status when its timer ends die.",
          cues: ["raidwide"],
          roleNotes: {
            healer: "Use party healing immediately; everyone must be at full HP.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "prima"],
          },
        },
        {
          id: "absolute-fire-blizzard",
          type: "mechanic",
          placement: "support",
          mechanicName: "Absolute Fire III / Absolute Blizzard III",
          command: "Fire: stop completely · Blizzard: keep moving",
          see: "Every player gets a countdown with a pause or play symbol",
          detail:
            "When the countdown resolves, Fire applies Pyretic, which punishes movement and actions; Blizzard freezes players who are not moving. The same rule returns with an imbued Coruscance.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "prima"],
          },
        },
        {
          id: "ascendance-active-time-maneuver",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ascendance",
          command: "Keep the Will gauge above zero until time expires",
          see: "The party is fettered and the Active Time Maneuver appears",
          detail:
            "Press inputs repeatedly for the full timer. One player failing the maneuver wipes the party.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "prima"],
          },
        },
        {
          id: "ultimate-crossover-limit-break",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ultimate Crossover",
          command: "Tank: use Limit Break 3 for the incoming hit",
          see: "The boss's four Limit Break gauges finish charging",
          detail:
            "The party cannot survive Ultimate Crossover without the tank Limit Break. This also establishes the phase-two checkpoint.",
          cues: ["raidwide"],
          roleNotes: {
            tank: "Use Tank Limit Break 3 as the boss's gauges finish.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "prima"],
          },
        },
        {
          id: "specter-twincast-towers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Specter of Light: Twincast",
          command: "Put two players in each meteor tower",
          see: "Four meteor towers appear around the arena",
          detail:
            "Each tower needs two players to soak it. Read the tower indicators if a different required count is displayed.",
          cues: ["stack"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "prima", "hungrychad"],
          },
        },
        {
          id: "radiant-limit-breaks",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Radiant Limit Breaks",
          command: "Spread cones · split line stacks · send meteors out",
          see: "The boss charges one, two, or three Limit Break gauges",
          detail:
            "One gauge marks players for separate cones (Radiant Braver); two marks the healers for separate line stacks (Radiant Desperado); three marks four players with large meteors, while unmarked players stay clear (Radiant Meteor).",
          cues: ["spread", "line-stack"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "prima", "hungrychad"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV Datamining: ContentFinderCondition and BNpcName sheets",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Seat of Sacrifice",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Seat_of_Sacrifice",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Seat of Sacrifice - Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-seat-of-sacrifice",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "prima",
      title: "Final Fantasy XIV: Shadowbringers - The Seat of Sacrifice Guide",
      url: "https://primagames.com/gaming/final-fantasy-xiv-shadowbringers-the-seat-of-sacrifice-guide",
      kind: "article",
      author: "Tim McDonald",
      revision: "2020-08-12",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "hungrychad",
      title: "The Seat of Sacrifice (Normal) Guide",
      url: "https://www.hungrychad.com/2020/08/ffxiv-the-seat-of-sacrifice-normal-guide.html",
      kind: "article",
      author: "Chad",
      revision: "2020-08-13",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} satisfies EncounterGuide;
