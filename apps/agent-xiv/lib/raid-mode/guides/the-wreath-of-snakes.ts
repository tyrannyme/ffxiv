import type { EncounterGuide } from "../types";

/**
 * Covers the normal-mode Wreath of Snakes. The target and action identities come from current game
 * data; mechanic priority remains unreviewed until it has been checked in a live normal-mode run.
 */
export const THE_WREATH_OF_SNAKES_GUIDE = {
  schemaVersion: 3,
  id: "the-wreath-of-snakes-en-generated-1",
  dutyId: "cfc:637",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "phased-single-boss",
  },
  sections: [
    {
      id: "seiryu",
      order: 10,
      kind: "boss",
      name: "Seiryu",
      bossNameId: 7922,
      watch: {
        enterWhen: [{ type: "target", names: ["Seiryu"], nameIds: [7922] }],
        phases: [
          {
            id: "from-the-dragons-wake",
            order: 1,
            name: "From the Dragon's Wake",
            enterWhen: [{ type: "cast", actionIds: [14336] }],
          },
        ],
      },
      cards: [
        {
          id: "coursing-river-island",
          type: "lead",
          placement: "lead",
          mechanicName: "Coursing River",
          command: "Stand by the snakes; let the current push you across.",
          see: "Blue Orochi line one edge and arrows point across the island",
          detail:
            "The current covers the platform and pushes away from the snakes. Starting on their side keeps the landing on the central island instead of in the water.",
          cues: ["knockback", "push"],
          castActionIds: [14350],
          castBar: {
            abilityName: "Coursing River",
            sourceIds: ["gamerescape", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamerescape", "bossmod"],
          },
        },
        {
          id: "sigils-in-or-out",
          type: "mechanic",
          placement: "support",
          mechanicName: "Sigils",
          command: "Serpent eye: go in. Yin-yang: move out.",
          see: "Seiryu jumps to a player and a symbol appears around him",
          detail:
            "The black-and-white yin-yang is a point-blank blast. The ring of dragons is a donut: stand in melee range around Seiryu, or at maximum caster range.",
          cues: ["donut"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamerescape", "consolegameswiki"],
          },
        },
        {
          id: "head-shiki-stagger-deaths",
          type: "mechanic",
          placement: "support",
          mechanicName: "Head Shiki / Seiryu's Focus",
          command: "Stagger Head Shiki deaths; heal between explosions.",
          see: "Numa-no-shiki and Doro-no-shiki spawn under Seiryu's Focus gauge",
          detail:
            "Their deaths are raidwide damage, and the large Numa-no-shiki hits much harder. Kill all eight before the gauge fills, but avoid overlapping several death explosions.",
          cues: ["adds", "raidwide"],
          roleNotes: {
            healer: "Expect a raidwide on every add death; save recovery for the large head.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamerescape", "tjpedia"],
          },
        },
        {
          id: "yama-handprint",
          type: "mechanic",
          placement: "support",
          mechanicName: "Yama-no-shiki handprint",
          command: "Watch the hand; cross the center line to safety.",
          see: "Yama-no-shiki raises a hand over one half of the island",
          detail:
            "Its unmarked hand slam covers either the east or west half. Stay near the center line so you can step to the other side, then avoid taking repeated hits with Blunt Resistance Down.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamerescape"],
          },
        },
        {
          id: "serpent-ascending-meteors",
          type: "mechanic",
          placement: "support",
          mechanicName: "Serpent Ascending",
          command: "Fill every blue meteor circle.",
          see: "Four blue circles appear around the island after Force of Nature",
          detail:
            "Assign one player to each circle. An empty circle explodes for heavy party damage and gives everyone Damage Down.",
          cues: ["spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamerescape", "tjpedia"],
          },
        },
        {
          id: "forbidden-arts-two-hits",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Forbidden Arts",
          command: "Stay stacked through both line-stack hits.",
          see: "A player receives the line-stack marker",
          detail:
            "It resolves twice. Pre-stack before Coursing River when both are happening, so the group is together before the knockback.",
          cues: ["line-stack"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamerescape", "consolegameswiki"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "consolegameswiki",
      title: "The Wreath of Snakes",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Wreath_of_Snakes",
      kind: "wiki",
      author: "FFXIV Online Wiki contributors",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamerescape",
      title: "The Wreath of Snakes",
      url: "https://ffxiv.gamerescape.com/wiki/The_Wreath_of_Snakes",
      kind: "wiki",
      author: "Gamer Escape contributors",
      revision: "2242639",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "tjpedia",
      title: "Wreath of Snakes",
      url: "https://www.tjpedia.com/wiki/trials/wreath-of-snakes",
      kind: "community",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Wreath of Snakes normal module",
      url: "https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Stormblood/Trial/T09Seiryu.cs",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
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
