import type { EncounterGuide } from "../types";

/**
 * Sparse synced-Extreme callouts for CFC 693 only. This is not the normal
 * story trial The Dying Gasp, nor an unrestricted mount-farm route.
 */
export const THE_MINSTRELS_BALLAD_HADESS_ELEGY_GUIDE = {
  schemaVersion: 3,
  id: "the-minstrels-ballad-hadess-elegy-en-generated-1",
  dutyId: "cfc:693",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
    prepSectionId: "synced-extreme-note",
  },
  sections: [
    {
      id: "synced-extreme-note",
      order: 10,
      kind: "prep",
      name: "Synced Extreme",
      cards: [
        {
          id: "extreme-not-normal-or-unsynced",
          type: "duty-note",
          placement: "reference",
          when: "Before pulling",
          severity: "wipe-risk",
          command: "Use this for synced Extreme, not normal or an unsync burn.",
          see: "Duty name: The Minstrel's Ballad: Hades's Elegy",
          detail:
            "This is the level 80, item level 450 Extreme trial (CFC 693), not the story trial The Dying Gasp. Unrestricted high-level parties can skip rotations; synced groups must clear each separate phase's damage check and execute the full sequence.",
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "cgwiki"],
          },
        },
      ],
    },
    {
      id: "hades",
      order: 20,
      kind: "boss",
      name: "Hades",
      bossNameId: 8352,
      watch: {
        enterWhen: [{ type: "target", names: ["Hades"], nameIds: [8352] }],
      },
      cards: [
        {
          id: "ancient-double-spread",
          type: "lead",
          placement: "lead",
          mechanicName: "Ancient Double: Shadow Spread",
          command: "Spread to clocks, then step between the first cones.",
          see: "Hades casts Shadow Spread while Ancient Double is active",
          detail:
            "The first set fixes each player's cone location; the duplicate fires in those same locations. Keep the party separated for the first hit and use the gap for the second.",
          cues: ["spread", "sequence"],
          castActionIds: [18344],
          castBar: {
            abilityName: "Shadow Spread",
            sourceIds: ["cgwiki", "clees", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "clees", "game-data"],
          },
        },
        {
          id: "bad-faith-double-move",
          type: "mechanic",
          placement: "support",
          mechanicName: "Bad Faith",
          command: "Stand in a safe quadrant, then move adjacent after the first hit.",
          see: "Hades's side spikes point toward their first line attacks",
          detail:
            "Ancient Double fires the opposite set next. Read which quadrants the spikes face, take either safe quadrant, then cross into the just-resolved adjacent quadrant.",
          cues: ["lane", "sequence"],
          castActionIds: [18347],
          castBar: {
            abilityName: "Bad Faith",
            sourceIds: ["cgwiki", "clees", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "clees", "game-data"],
          },
        },
        {
          id: "nabriales-comets-and-tethers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Nabriales's Shade",
          command: "Tanks soak rotating Comets; aim DPS tethers away from them.",
          see: "Paired Comet towers rotate around the arena as DPS gain Dark II tethers",
          detail:
            "An empty Comet is lethal to the raid. Tanks split to cover the paired towers; DPS keep Dark II away from the center, one another, and the second tower pair so the tanks do not take its vulnerability.",
          cues: ["tankbuster", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "clees"],
          },
        },
        {
          id: "elemental-shades-match-and-swap",
          type: "mechanic",
          placement: "support",
          mechanicName: "Igeyorhm and Lahabrea",
          command: "Attack your matching shade; take the opposite-color tether, then swap.",
          see: "Fire/ice brands appear, followed by red and blue corner tethers",
          detail:
            "Burning Brand attacks Igeyorhm and must take blue; Freezing Brand attacks Lahabrea and must take red. The next Sphere cast flips the brands, so everyone changes target and tanks swap their shades before the following tankbusters.",
          cues: ["adds", "tankbuster"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "clees"],
          },
        },
        {
          id: "universal-manipulation-resolve-debuffs",
          type: "mechanic",
          placement: "support",
          mechanicName: "Universal Manipulation",
          command: "Full-heal supports; DPS take one donut, spread, then look away.",
          see: "Ascian Prime begins casting Universal Manipulation",
          detail:
            "Supports must clear Doom at full HP and keep their Ancient Circle donuts apart. DPS deliberately consume exactly one donut to clear Beyond Death, then spread their Forked Lightning and turn from Cursed Shriek before it expires. Use the party's assigned positions rather than improvising a formation.",
          cues: ["donut", "spread"],
          castActionIds: [18376],
          castBar: {
            abilityName: "Universal Manipulation",
            sourceIds: ["cgwiki", "clees", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "clees", "game-data"],
          },
        },
        {
          id: "again-the-martyr-knockback",
          type: "mechanic",
          placement: "support",
          mechanicName: "Again the Martyr",
          command: "Pre-position for the knockback: DPS spread, each healer stacks with a tank.",
          see: "Hades casts Again the Martyr; DPS receive circles and healers receive stacks",
          detail:
            "Wail of the Lost cannot be negated. Use the knockback to reach assigned safe positions: each DPS resolves alone while each healer's Dark Flame is shared with a tank.",
          cues: ["knockback", "stack"],
          castActionIds: [18398],
          castBar: {
            abilityName: "Again the Martyr",
            followupAbilityNames: ["Wail of the Lost"],
            sourceIds: ["cgwiki", "clees", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "clees", "game-data"],
          },
        },
        {
          id: "quadrastrike-towers",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Quadrastrike",
          command: "Tanks soak the towers; mitigate and heal through the final bleed.",
          see: "Two towers appear during Quadrastrike after its opening raid damage",
          detail:
            "Both towers require a tank or the raid wipes. The final hit applies a heavy bleed, so plan tank mitigation and party recovery before the next mechanics.",
          cues: ["tankbuster", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["clees", "eorzean-tavern"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition, BNpcName, and Action sheets",
      url: "https://github.com/xivdev/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Minstrel's Ballad: Hades's Elegy",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Minstrel%27s_Ballad%3A_Hades%27s_Elegy",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "clees",
      title: "The Minstrel's Ballad: Hades's Elegy",
      url: "https://clees.me/guides/hades-ex/",
      kind: "article",
      author: "CleeS",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "Hades Extreme Guide (Hades's Elegy) – Full Mechanics & Strategy",
      url: "https://eorzeantavern.com/minstrels-ballad-hadess-elegy-extreme/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
