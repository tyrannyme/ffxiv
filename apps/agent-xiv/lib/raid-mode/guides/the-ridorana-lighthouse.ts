import type { EncounterGuide } from "../types";

/**
 * Target IDs, action IDs, and the published Duty Information order are game-data backed; live
 * bridge behavior and the later Construct 7 variants still need checking in the game.
 */
export const THE_RIDORANA_LIGHTHOUSE_GUIDE = {
  schemaVersion: 3,
  id: "the-ridorana-lighthouse-en-generated-1",
  dutyId: "cfc:550",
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
      id: "famfrit",
      order: 10,
      kind: "boss",
      name: "Famfrit, the Darkening Cloud",
      bossNameId: 7245,
      watch: {
        objectiveIndex: 0,
        enterWhen: [{ type: "target", names: ["Famfrit, the Darkening Cloud"], nameIds: [7245] }],
      },
      cards: [
        {
          id: "famfrit-tsunami-amphora",
          type: "lead",
          placement: "lead",
          mechanicName: "Tsunami",
          command: "Move out of the amphora's aimed quadrant.",
          see: "Famfrit is knocked to center and aims his water-filled amphora",
          detail:
            "After the knockback, the amphora's direction predicts the following column or half-arena attack. The edge is dangerous, so move early instead of relying on knockback immunity.",
          cues: ["knockback", "lane"],
          castActionIds: [11336],
          castBar: {
            abilityName: "Tsunami",
            sourceIds: ["game-data", "pocket-guide", "console-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "pocket-guide", "console-wiki", "lodestone"],
          },
        },
        {
          id: "famfrit-darkening-rainfall",
          type: "mechanic",
          placement: "support",
          mechanicName: "Darkening Rainfall",
          command: "Kill your Dark Rain before its cast resolves.",
          see: "Dark Rain adds spawn as blue puddles cover the arena",
          detail:
            "Each alliance normally takes one. Letting an add finish its cast deals heavy raid damage and applies Magic Vulnerability Up, making the following overlap far less recoverable.",
          cues: ["adds", "poison"],
          castActionIds: [11327],
          castBar: {
            abilityName: "Darkening Rainfall",
            sourceIds: ["game-data", "pocket-guide"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "pocket-guide", "gameskinny"],
          },
        },
      ],
    },
    {
      id: "belias",
      order: 20,
      kind: "boss",
      name: "Belias, the Gigas",
      bossNameId: 7223,
      watch: {
        objectiveIndex: 2,
        enterWhen: [{ type: "target", names: ["Belias, the Gigas"], nameIds: [7223] }],
      },
      cards: [
        {
          id: "belias-time-eruption",
          type: "lead",
          placement: "lead",
          mechanicName: "Time Eruption",
          command: "Stand in a slow clock, then move to fast-clock space.",
          see: "Every floor square gains a clock with fast or slow hands",
          detail:
            "Fast clocks explode first. Use a slow square until they clear, then immediately take the space the fast clocks vacated before the slow clocks detonate.",
          cues: ["sequence"],
          castActionIds: [11486],
          castBar: {
            abilityName: "Time Eruption",
            sourceIds: ["game-data", "pocket-guide", "lodestone"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "pocket-guide", "gameskinny", "lodestone"],
          },
        },
        {
          id: "belias-hand-of-time",
          type: "mechanic",
          placement: "support",
          mechanicName: "the Hand of Time",
          command: "Tethered: run from your nail without crossing tethers.",
          see: "A nail tethers to you during the Hand of Time phase",
          detail:
            "Stretch your tether until its stack falls to one. Untethered players must not cross one: crossing stuns them and can strand them in the follow-up attacks.",
          cues: ["sequence"],
          castActionIds: [11493],
          castBar: {
            abilityName: "the Hand of Time",
            sourceIds: ["game-data", "pocket-guide"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "pocket-guide", "lodestone"],
          },
        },
      ],
    },
    {
      id: "construct-7",
      order: 30,
      kind: "boss",
      name: "Construct 7",
      bossNameId: 7237,
      watch: {
        objectiveIndex: 4,
        enterWhen: [{ type: "target", names: ["Construct 7"], nameIds: [7237] }],
      },
      cards: [
        {
          id: "construct-7-computation",
          type: "lead",
          placement: "lead",
          mechanicName: "Computation Mode",
          command: "Add a pad number only if it solves the command.",
          see: "Your HP becomes one digit and 1–4 pads appear",
          detail:
            "Use your displayed HP plus a pad to satisfy Divide by 3, 4, or 5; for Indivisible, make a prime (2, 3, 5, 7, 11, or 13). Do not enter a pad if your HP already works. Failure gives Computation Error before Incinerate.",
          cues: ["sequence", "raidwide"],
          castActionIds: [11351, 20677, 20678, 20679, 20680],
          castBar: {
            abilityName: "Computation Mode",
            alternateAbilityNames: ["Indivisible"],
            followupAbilityNames: ["Divide by Three", "Divide by Four", "Divide by Five"],
            sourceIds: ["game-data", "console-wiki", "lodestone"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "console-wiki", "gameskinny", "lodestone"],
          },
        },
        {
          id: "construct-7-dispose",
          type: "mechanic",
          placement: "support",
          mechanicName: "Dispose",
          command: "Get behind Construct 7 and follow its rotation.",
          see: "Construct 7 lands center and begins rotating its upper body",
          detail:
            "Dispose is an untelegraphed, arena-long rotating cleave and can kill. Stay at the rear; if clipped, run with the rotation so it passes you rather than hitting repeatedly.",
          cues: ["cleave", "sequence"],
          castActionIds: [11359],
          castBar: {
            abilityName: "Dispose",
            sourceIds: ["game-data", "console-wiki", "lodestone"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "console-wiki", "lodestone"],
          },
        },
      ],
    },
    {
      id: "yiazmat",
      order: 40,
      kind: "boss",
      name: "Yiazmat",
      bossNameId: 7070,
      watch: {
        objectiveIndex: 6,
        enterWhen: [{ type: "target", names: ["Yiazmat"], nameIds: [7070] }],
      },
      cards: [
        {
          id: "yiazmat-magnetic-lysis",
          type: "lead",
          placement: "lead",
          mechanicName: "Magnetic Lysis",
          command: "Take the half opposite your polarity mark.",
          see: "You gain a red plus or blue minus as the floor splits colors",
          detail:
            "Plus goes blue and minus goes red. The matching side applies levitation; clear it on the opposite half even after the floor colors fade, or Cyclone can throw you from the arena.",
          cues: ["sequence", "push"],
          castActionIds: [11306],
          castBar: {
            abilityName: "Magnetic Lysis",
            sourceIds: ["game-data", "console-wiki", "pocket-guide"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "console-wiki", "pocket-guide", "lodestone"],
          },
        },
        {
          id: "yiazmat-white-breath",
          type: "mechanic",
          placement: "support",
          mechanicName: "White Breath",
          command: "Get inside Yiazmat's hitbox.",
          see: "Yiazmat begins casting White Breath",
          detail:
            "The icy breath covers the platform outside his body. Being close is the only safe position; move in before the cast completes rather than trying to outrun it around the edge.",
          cues: ["donut"],
          castActionIds: [11313],
          castBar: {
            abilityName: "White Breath",
            sourceIds: ["game-data", "console-wiki", "pocket-guide"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "console-wiki", "pocket-guide", "gameskinny"],
          },
        },
        {
          id: "yiazmat-archaeodemons-heart",
          type: "mechanic",
          placement: "support",
          mechanicName: "Archaeodemons and Heart of the Dragon",
          command: "Separate the Archaeodemons, then burn the Heart.",
          see: "Three Archaeodemons arrive after Cyclone",
          detail:
            "Keep the demons apart: nearby pairs become invulnerable. Kill all three, then immediately destroy the Heart of the Dragon before its Mana meter fills; breaking it ends the phase and heavily damages Yiazmat.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "gameskinny"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "console-wiki",
      title: "The Ridorana Lighthouse",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Ridorana_Lighthouse",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pocket-guide",
      title: "The Ridorana Lighthouse (Normal)",
      url: "https://ffxiv.guide/sb/the-ridorana-lighthouse",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "lodestone",
      title: "Condensed Raid Guides VI: Ivalice + Omega",
      url: "https://na.finalfantasyxiv.com/lodestone/character/1039312/blog/4025957/",
      kind: "community",
      author: "Tiercel Noire",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gameskinny",
      title: "FFXIV Ridorana Lighthouse Raid Guide",
      url: "https://www.gameskinny.com/tips/ffxiv-ridorana-lighthouse-raid-guide/",
      kind: "article",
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
