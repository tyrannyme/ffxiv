import type { EncounterGuide } from "../types";

/**
 * Covers Aglaia. Target identities and cast IDs are from the current BossMod CFC modules;
 * objective ordering and player-facing priorities are corroborated by current practitioner
 * sources.
 */
export const AGLAIA_GUIDE = {
  schemaVersion: 3,
  id: "aglaia-en-generated-1",
  dutyId: "cfc:866",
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
      id: "byregot",
      order: 10,
      kind: "boss",
      name: "Byregot",
      bossNameId: 11281,
      watch: {
        objectiveIndex: 0,
        enterWhen: [{ type: "target", names: ["Byregot"], nameIds: [11281] }],
      },
      cards: [
        {
          id: "byregot-moving-floor",
          type: "lead",
          placement: "lead",
          mechanicName: "Moving blocks",
          command: "Stand where the blocks will slide; avoid the center line.",
          see: "Hammers appear beside the block rows after the arena breaks",
          detail:
            "Hammers move their entire row one tile. A block sliding out from under you is fatal; during Byregot's Spire, also leave the middle three columns and use the newly moved safe row.",
          cues: ["lane"],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "lodestone", "bossmod"],
          },
        },
      ],
    },
    {
      id: "rhalgr",
      order: 20,
      kind: "boss",
      name: "Rhalgr",
      bossNameId: 11273,
      watch: {
        objectiveIndex: 2,
        enterWhen: [{ type: "target", names: ["Rhalgr"], nameIds: [11273] }],
      },
      cards: [
        {
          id: "rhalgr-beacon-fingers",
          type: "lead",
          placement: "lead",
          mechanicName: "Rhalgr's Beacon",
          command: "Take a clear finger; let the knockback land you on it.",
          see: "Green knockback lanes lead from the center toward the fingers",
          detail:
            "Choose a lane that ends on solid finger ground and has no purple Hell of Lightning orb. Missing a finger means falling from the arena.",
          cues: ["knockback"],
          castActionIds: [28842],
          castBar: {
            abilityName: "Rhalgr's Beacon",
            sourceIds: ["cgwiki", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "bossmod"],
          },
        },
        {
          id: "rhalgr-advent-portals",
          type: "mechanic",
          placement: "support",
          mechanicName: "Advent of the Eighth",
          command: "Move to the half opposite the portal he will punch.",
          see: "Rhalgr draws back a hand toward a colored portal",
          detail:
            "Hand of the Destroyer strikes the arena half matching that portal's color. If a comet is beside the punched portal, stand directly beneath the comet instead.",
          cues: ["lane"],
          castActionIds: [28839],
          castBar: {
            abilityName: "Advent of the Eighth",
            followupAbilityNames: ["Hand of the Destroyer"],
            sourceIds: ["cgwiki", "pcgamesn", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pcgamesn", "bossmod"],
          },
        },
      ],
    },
    {
      id: "azeyma",
      order: 30,
      kind: "boss",
      name: "Azeyma",
      bossNameId: 11277,
      watch: {
        objectiveIndex: 3,
        enterWhen: [{ type: "target", names: ["Azeyma"], nameIds: [11277] }],
      },
      cards: [
        {
          id: "azeyma-wildfire-ward",
          type: "lead",
          placement: "lead",
          mechanicName: "Wildfire Ward",
          command: "Memorize the knockback order; stay in the triangle.",
          see: "Flames leave a central triangle and three numbered knockback lines",
          detail:
            "The lines resolve in their displayed order. Set up on the long edge of the triangle so each push stays out of the burning floor; knockback immunity can cover two pushes.",
          cues: ["knockback", "sequence"],
          castActionIds: [28826],
          castBar: {
            abilityName: "Wildfire Ward",
            sourceIds: ["cgwiki", "pcgamesn", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pcgamesn", "bossmod"],
          },
        },
      ],
    },
    {
      id: "naldthal",
      order: 40,
      kind: "boss",
      name: "Nald'thal",
      bossNameId: 11286,
      watch: {
        objectiveIndex: 5,
        enterWhen: [{ type: "target", names: ["Nald'thal"], nameIds: [11286] }],
      },
      cards: [
        {
          id: "naldthal-tipped-scales",
          type: "lead",
          placement: "lead",
          mechanicName: "Tipped Scales",
          command: "Cross to the side opposite your tethered add.",
          see: "Soul's Measure adds die, On Balance appears, and the arena splits",
          detail:
            "Balance both halves before petrification: players weigh 1 and the defeated tethered adds weigh 2 or 3. Watch the scale at the north edge; an unbalanced scale wipes the alliance.",
          cues: ["adds", "sequence"],
          castActionIds: [28965],
          castBar: {
            abilityName: "Balance",
            sourceIds: ["cgwiki", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "lodestone", "pcgamesn", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Aglaia — Final Fantasy XIV Online Wiki",
      url: "https://ffxiv.consolegameswiki.com/wiki/Aglaia",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "lodestone",
      title: "Condensed Raid Guides X: Twelve and Pandæmonium",
      url: "https://na.finalfantasyxiv.com/lodestone/character/1039312/blog/5340624/",
      kind: "community",
      author: "Tiercel Noire",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pcgamesn",
      title: "FFXIV Aglaia Alliance Raid: how to defeat every boss",
      url: "https://www.pcgamesn.com/final-fantasy-xiv-a-realm-reborn/ffxiv-aglaia-raid",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod Endwalker Aglaia encounter modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Endwalker/Alliance",
      kind: "code",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
