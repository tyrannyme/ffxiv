import type { EncounterGuide } from "../types";

/**
 * Covers normal-mode Alphascape V3.0 (O11N). The authoring packet has no CFC-specific encounter
 * module, so only actor-name tracking is used; target IDs and arena geometry still need checking
 * in the game.
 */
export const ALPHASCAPE_V3_GUIDE = {
  schemaVersion: 3,
  id: "alphascape-v3-en-generated-1",
  dutyId: "cfc:589",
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
      id: "omega",
      order: 10,
      kind: "boss",
      name: "Omega",
      watch: {
        enterWhen: [{ type: "target", names: ["Omega"] }],
      },
      cards: [
        {
          id: "delta-attack-jammer",
          type: "lead",
          placement: "lead",
          mechanicName: "Delta Attack",
          command: "Jam the Conductive Focus until the meter fills.",
          see: "Omega charges Delta Attack and a Conductive Focus appears",
          detail:
            "Target the Focus in the arena center and repeatedly use Omega Jammer. The completed meter makes the protective field; without it, Delta Attack wipes the raid.",
          cues: ["raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "gamerescape", "cavendish"],
          },
        },
        {
          id: "wave-cannon-sides",
          type: "mechanic",
          placement: "support",
          mechanicName: "Starboard / Larboard Wave Cannon",
          command: "Dodge the named side of Omega; re-read after it turns.",
          see: "Omega casts Starboard or Larboard Wave Cannon",
          detail:
            "Starboard strikes Omega's right and Larboard its left. Omega turns around before the second cannon, so use its current facing rather than your original position.",
          cues: ["cleave", "sequence"],
          castActionIds: [12898, 12900],
          castBar: {
            abilityName: "Starboard Wave Cannon",
            alternateAbilityNames: ["Larboard Wave Cannon"],
            sourceIds: ["console-wiki", "cavendish", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "cavendish", "game-data"],
          },
        },
        {
          id: "peripheral-synthesis-jammer",
          type: "mechanic",
          placement: "support",
          mechanicName: "Peripheral Synthesis",
          command: "Jam a small rocket-punch wall to open a gap.",
          see: "Rocket Punch adds form along an arena edge",
          detail:
            "Do not try to burn the small fists normally. Use Omega Jammer on one to create a path, then avoid the moving wall and its knockback.",
          cues: ["lane", "knockback"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "cavendish"],
          },
        },
        {
          id: "program-loop-soaks",
          type: "mechanic",
          placement: "support",
          mechanicName: "Level Checker: Executable",
          command: "Stand in a yellow circle to clear Looper.",
          see: "Level Checker creates yellow circles during Program Loop",
          detail:
            "Each circle needs a player on the first sequence. On the second, go out from Level Checker's point-blank blast, then back in to avoid the outer ring and share the remaining circles.",
          cues: ["donut", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "gamerescape"],
          },
        },
        {
          id: "tethered-mustard-bomb",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Tethered Mustard Bomb",
          command: "Off-tank: take the tether and leave the group.",
          see: "A Mustard Bomb tether attaches to a random player",
          detail:
            "The tethered follow-up is a large blast that heavily damages and paralyzes anyone nearby. Keep it away from the party; the ordinary primary-target Mustard Bomb remains a tankbuster.",
          cues: ["tankbuster"],
          roleNotes: {
            tank: "Off-tank, intercept the tether promptly and separate from the party.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "console-wiki",
      title: "Alphascape V3.0",
      url: "https://ffxiv.consolegameswiki.com/wiki/Alphascape_V3.0",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamerescape",
      title: "Alphascape V3.0",
      url: "https://ffxiv.gamerescape.com/wiki/Alphascape_V3.0",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cavendish",
      title: "Omega – Normal",
      url: "https://cavendishquests.wordpress.com/instances/raids/omega-normal/",
      kind: "community",
      author: "Cavendish Quests",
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
