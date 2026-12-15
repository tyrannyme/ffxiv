import type { EncounterGuide } from "../types";

/**
 * Focuses on the alliance-wide assignments that can deadlock progress or punish the entire
 * 24-player group.
 */
export const THE_PUPPETS_BUNKER_GUIDE = {
  schemaVersion: 3,
  id: "the-puppets-bunker-en-generated-1",
  dutyId: "cfc:736",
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
      id: "aegis-unit",
      order: 10,
      kind: "boss",
      name: "813P-operated Aegis Unit",
      bossNameId: 9642,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["813P-operated aegis unit"],
            nameIds: [9642],
          },
        ],
      },
      cards: [
        {
          id: "aegis-unit-saturation-bombing",
          type: "lead",
          placement: "lead",
          mechanicName: "Saturation Bombing",
          command: "Kill your Flight Unit before Saturation Bombing finishes.",
          see: "A targetable Flight Unit begins a long Saturation Bombing cast",
          detail:
            "Each alliance has its own add. An unresolved cast deals heavy damage to the entire alliance, so switch immediately and use burst on your assigned unit.",
          cues: ["adds", "raidwide"],
          castActionIds: [20631],
          castBar: {
            abilityName: "Maneuver: Saturation Bombing",
            sourceIds: ["cgwiki", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "bossmod"],
          },
        },
      ],
    },
    {
      id: "light-artillery-units",
      order: 20,
      kind: "trash",
      name: "Light artillery units",
      bossNameId: 9652,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["light artillery unit"],
            nameIds: [9652],
          },
        ],
      },
      cards: [
        {
          id: "light-artillery-units-volt-array",
          type: "lead",
          placement: "lead",
          mechanicName: "Maneuver: Volt Array",
          command: "Interrupt Volt Array on every light artillery unit.",
          see: "A light artillery unit casts Maneuver: Volt Array",
          detail:
            "This is an interrupt assignment, not a heal check. Missed casts apply Paralysis to the whole alliance; coordinate stuns only if an interrupt is unavailable.",
          cues: ["adds", "raidwide"],
          castActionIds: [21009],
          castBar: {
            abilityName: "Maneuver: Volt Array",
            sourceIds: ["gamerescape", "bossmod"],
          },
          roleNotes: {
            tank: "Save Interject for your unit's Volt Array.",
            ranged: "Save Head Graze for your unit's Volt Array.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamerescape", "bossmod"],
          },
        },
      ],
    },
    {
      id: "superior-flight-units",
      order: 30,
      kind: "boss",
      name: "Superior Flight Units",
      bossNameId: 9364,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: [
              "724P-operated superior flight unit (A-lpha)",
              "767P-operated superior flight unit (B-eta)",
              "772P-operated superior flight unit (C-hi)",
            ],
            nameIds: [9364, 9617, 9618],
          },
        ],
      },
      cards: [
        {
          id: "superior-flight-units-shield-protocol",
          type: "lead",
          placement: "lead",
          mechanicName: "Shield Protocol",
          command: "Attack your alliance's shield-matched Flight Unit.",
          see: "Your party receives Shield Protocol A, B, or C",
          detail:
            "While shielded, each unit takes drastically reduced damage from players without its matching protocol. Finish your assigned unit first; once it dies, its party can help the remaining units.",
          cues: ["adds"],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "bossmod"],
          },
        },
        {
          id: "superior-flight-units-line-stack",
          type: "mechanic",
          placement: "support",
          mechanicName: "High-powered Laser",
          command: "Stack with your party; aim the line away from others.",
          see: "An orange line-stack marker appears in each party",
          detail:
            "Each hit applies Magic Vulnerability Up. Keep the three party lines separated so no player is struck by another alliance's laser.",
          cues: ["line-stack", "stack"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "twinfinite", "bossmod"],
          },
        },
      ],
    },
    {
      id: "heavy-artillery-unit",
      order: 40,
      kind: "boss",
      name: "905P-operated Heavy Artillery Unit",
      bossNameId: 9650,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["905P-operated heavy artillery unit"],
            nameIds: [9650],
          },
        ],
      },
      cards: [
        {
          id: "heavy-artillery-unit-compound-towers",
          type: "lead",
          placement: "lead",
          mechanicName: "Operation: Synthesize Compound",
          command: "Fill every yellow tower with at least three players.",
          see: "Screens tether to yellow tower circles on the floor",
          detail:
            "A tower turns blue when adequately soaked. Split across the room instead of overfilling one: any underfilled tower damages the entire alliance.",
          cues: ["stack", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "twinfinite", "bossmod"],
          },
        },
      ],
    },
    {
      id: "compound-2p",
      order: 50,
      kind: "boss",
      name: "Compound 2P",
      bossNameId: 9644,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Compound 2P"],
            nameIds: [9644],
          },
        ],
      },
      cards: [
        {
          id: "compound-2p-energy-compression",
          type: "lead",
          placement: "lead",
          mechanicName: "Energy Compression",
          command: "Take an empty tower; cover the next set too.",
          see: "Six tower circles appear across the arena",
          detail:
            "One player in each tower prevents the first detonation. A second set follows, so leave promptly and claim another unoccupied circle rather than stacking on a filled tower.",
          cues: ["stack", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["twinfinite", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Puppets' Bunker",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Puppets%27_Bunker",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamerescape",
      title: "FFXIV Shadowbringers Guide: The Puppets' Bunker",
      url: "https://gamerescape.com/2020/08/14/ffxiv-shadowbringers-guide-the-puppets-bunker/",
      kind: "article",
      author: "Gamer Escape",
      revision: "2020-08-14",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "twinfinite",
      title: "FFXIV Puppets' Bunker Alliance Raid Guide",
      url: "https://twinfinite.net/guides/ffxiv-puppets-bunker-alliance-raid-guide/",
      kind: "article",
      author: "Zhiqing Wan",
      revision: "2020-08-28",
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
    {
      id: "bossmod",
      title: "BossMod: The Puppets' Bunker alliance modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Shadowbringers/Alliance",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
