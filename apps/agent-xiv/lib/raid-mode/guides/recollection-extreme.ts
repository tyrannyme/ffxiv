import type { EncounterGuide } from "../types";

/**
 * Covers the synced Extreme trial. The advice deliberately concentrates on the Roseblood rule and
 * the mandatory party assignments; static-specific tile positions need live review before they are
 * prescribed.
 */
export const RECOLLECTION_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "recollection-extreme-en-generated-1",
  dutyId: "cfc:1031",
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
      id: "zelenia-extreme",
      order: 10,
      kind: "boss",
      name: "Zelenia",
      bossNameId: 13861,
      watch: {
        enterWhen: [{ type: "target", names: ["Zelenia"], nameIds: [13861] }],
        phases: [
          {
            id: "opening",
            order: 1,
            name: "Opening",
            enterWhen: [{ type: "target", names: ["Zelenia"], nameIds: [13861] }],
          },
          {
            id: "roseblood-drops",
            order: 2,
            name: "Roseblood Drops",
            enterWhen: [{ type: "cast", actionIds: [43189] }],
          },
          {
            id: "roseblood-blooms",
            order: 3,
            name: "Roseblood Blooms",
            enterWhen: [{ type: "cast", actionIds: [43193] }],
          },
        ],
      },
      cards: [
        {
          id: "roseblood-bloom-program-tiles",
          type: "lead",
          placement: "lead",
          mechanicName: "Roseblood Bloom",
          command: "Use your assigned safe tile; never cross the center puddle.",
          see: "Roseblood Bloom divides the arena into inner and outer rose tiles",
          detail:
            "A mechanic touching a rose tile also resolves across that tile and its adjacent rose tiles. Read the tile pattern before placing a spread, stack, tower, or rosebud; the central bleed puddle is never a route between tiles.",
          cues: ["sequence", "spread"],
          castActionIds: [43193, 43540, 43541, 43542, 43543, 43544],
          castBar: {
            abilityName: "Roseblood Bloom",
            alternateAbilityNames: [
              "Roseblood: 2nd Bloom",
              "Roseblood: 3rd Bloom",
              "Roseblood: 4th Bloom",
            ],
            sourceIds: ["icy-veins", "bossmod", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "hector", "bossmod", "game-data"],
          },
        },
        {
          id: "shock-place-and-soak",
          type: "mechanic",
          placement: "support",
          mechanicName: "Shock",
          command: "Place your circle or donut alone, then soak a tower.",
          see: "Four players receive circle countdowns and four receive donut countdowns",
          detail:
            "Each resolving puddle keeps pulsing and a second hit is lethal. Spread the initial markers without overlapping, then assign one player to each intercardinal tower.",
          cues: ["spread", "sequence"],
          castActionIds: [43169, 43226],
          castBar: {
            abilityName: "Shock",
            sourceIds: ["icy-veins", "hector", "bossmod", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "hector", "bossmod", "game-data"],
          },
        },
        {
          id: "blessed-barricade-adds-and-towers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Blessed Barricade",
          command: "Kill adds; bait tethered cleaves outward and soak towers.",
          see: "Four Roseblood Drops appear as shades tether players",
          detail:
            "This is a hard DPS check. Tethered players turn their shade's half-room cleave away from the middle and cannot soak; untethered players take the paired towers, which require three to four players each. Confirm the party's support/DPS side assignment before pulling.",
          cues: ["adds", "lane"],
          castActionIds: [43189, 43068, 43187, 43188],
          castBar: {
            abilityName: "Blessed Barricade",
            sourceIds: ["icy-veins", "hector", "bossmod", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "hector", "bossmod", "game-data"],
          },
        },
        {
          id: "escelons-fall-close-far-order",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Escelons' Fall",
          command: "Take the shown close/far bait; rotate after each wave.",
          see: "Witch Hunt markers show a close or far sequence before cone slashes",
          detail:
            "Each marker selects the four closest or four furthest players for a four-hit conal sequence. The hit applies a physical vulnerability, so the assigned four must rotate out before the next wave rather than taking consecutive sets.",
          cues: ["sequence", "cleave"],
          castActionIds: [43181, 43183],
          castBar: {
            abilityName: "Escelons' Fall",
            sourceIds: ["icy-veins", "hector", "bossmod", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "hector", "bossmod", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "icy-veins",
      title: "Recollection (Extreme) Trial Guide",
      url: "https://www.icy-veins.com/ffxiv/recollection-extreme-trial-guide",
      kind: "article",
      author: "Lyra",
      revision: "2025-03-30",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "hector",
      title: "Recollection Extreme Guide",
      url: "https://www.youtube.com/watch?v=AFaiOZK78tM",
      kind: "video",
      author: "Hector Hectorson",
      revision: "2025-03-26",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Recollection (Extreme) modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Dawntrail/Extreme/Ex4Zelenia",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV datamining: Content Finder, BNpcName, and Action sheets",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
