import type { EncounterGuide } from "../types";

/**
 * Covers normal-mode Abyssos: The Fifth Circle. The normal encounter's two arenas share one
 * Proto-Carbuncle encounter surface; exact live phase timing and cast-action identities still need
 * checking in the game.
 */
export const ABYSSOS_THE_FIFTH_CIRCLE_GUIDE = {
  schemaVersion: 3,
  id: "abyssos-the-fifth-circle-en-generated-1",
  dutyId: "cfc:872",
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
      id: "proto-carbuncle",
      order: 10,
      kind: "boss",
      name: "Proto-Carbuncle",
      bossNameId: 11440,
      watch: {
        enterWhen: [{ type: "target", names: ["proto-Carbuncle"], nameIds: [11440] }],
      },
      cards: [
        {
          id: "ruby-glow-reflection",
          type: "lead",
          placement: "lead",
          mechanicName: "Ruby Glow",
          command: "Read the cells; stand where the next hit cannot reflect.",
          see: "Glowing walls divide the arena into halves or cells",
          detail:
            "The walls themselves are safe to cross. Magic that reaches a wall instead fills the cell or side it came from, so choose an unmarked cell or the side opposite the boss before the follow-up resolves.",
          cues: ["sequence"],
          castBar: {
            abilityName: "Ruby Glow",
            sourceIds: ["icy-veins", "console-games-wiki", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "game-data"],
          },
        },
        {
          id: "searing-ray",
          type: "mechanic",
          placement: "support",
          mechanicName: "Searing Ray",
          command: "Get behind the boss; after Ruby Glow, cross away from it.",
          see: "Proto-Carbuncle jumps to a corner and casts Searing Ray",
          detail:
            "Without a wall, the cleave covers the arena in front of Proto-Carbuncle. With Ruby Glow active, the boss's side of the wall is unsafe instead.",
          cues: ["cleave"],
          castBar: {
            abilityName: "Searing Ray",
            sourceIds: ["icy-veins", "console-games-wiki", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "game-data"],
          },
        },
        {
          id: "topaz-stones-poison",
          type: "mechanic",
          placement: "support",
          mechanicName: "Topaz Stones",
          command: "Take the only normal-AoE quadrant; leave as poison grows.",
          see: "Three stones have expanding green circles and one has a small AoE",
          detail:
            "In the later arena, the small normal AoE marks the safe quadrant. Wait for it to resolve, then move through the newly clear space before the poison fills it.",
          cues: ["poison", "sequence"],
          castBar: {
            abilityName: "Topaz Stones",
            sourceIds: ["icy-veins", "console-games-wiki", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "game-data"],
          },
        },
        {
          id: "venom-squall",
          type: "mechanic",
          placement: "support",
          mechanicName: "Venom Squall",
          command: "Stack to bait, spread for circles, then stack again.",
          see: "Venom Squall follows Topaz Stones in the poison arena",
          detail:
            "The sequence is ground puddles, personal circle markers, then a shared stack. Keep the first bait and final stack in space the poison will not cover.",
          cues: ["spread", "stack"],
          castBar: {
            abilityName: "Venom Squall",
            sourceIds: ["icy-veins", "console-games-wiki", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "game-data"],
          },
        },
        {
          id: "starving-stampede",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Starving Stampede",
          command: "Start at the last edge marker; rotate into each cleared spot.",
          see: "A red bite icon traces four edge markers, then the center",
          detail:
            "Read the bite order. Begin at the last outer marker, then move to each location after its jump clears; stay out of the center for the final jump. A hit stuns you and leads to a lethal follow-up.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
        },
        {
          id: "toxic-crunch",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Toxic Crunch",
          command: "Tanks mitigate; heal the poison after the buster.",
          see: "Proto-Carbuncle casts Toxic Crunch in the later arena",
          detail:
            "This replaces Crunch and applies a short poison that Esuna cannot remove. Heal and mitigate it cleanly.",
          cues: ["tankbuster", "poison"],
          castBar: {
            abilityName: "Toxic Crunch",
            sourceIds: ["icy-veins", "console-games-wiki", "game-data"],
          },
          roleNotes: {
            tank: "Use mitigation; do not expect Esuna to clear the poison.",
            healer: "Prepare healing for the tank's unremovable poison.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "icy-veins",
      title: "The Fifth Circle Normal Raid Guide",
      url: "https://www.icy-veins.com/ffxiv/the-fifth-circle-normal-raid-guide",
      kind: "article",
      author: "Lyra",
      revision: "2022-08-24",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "console-games-wiki",
      title: "Abyssos: The Fifth Circle",
      url: "https://ffxiv.consolegameswiki.com/wiki/Abyssos:_The_Fifth_Circle",
      kind: "wiki",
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
