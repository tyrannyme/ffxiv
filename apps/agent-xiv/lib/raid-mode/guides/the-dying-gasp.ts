import type { EncounterGuide } from "../types";

/**
 * Covers the story-mode trial. No action IDs or phase casts are published: local encounter code
 * does not cover CFC 687.
 */
export const THE_DYING_GASP_GUIDE = {
  schemaVersion: 3,
  id: "the-dying-gasp-en-generated-1",
  dutyId: "cfc:687",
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
      id: "hades",
      order: 10,
      kind: "boss",
      name: "Hades",
      bossNameId: 8352,
      watch: {
        enterWhen: [{ type: "target", names: ["Hades"], nameIds: [8352] }],
      },
      cards: [
        {
          id: "hades-doom-circles",
          type: "lead",
          placement: "lead",
          mechanicName: "Doom circles",
          command: "Put at least one player on every glowing circle.",
          see: "Everyone gains Doom as five bright circles appear on the black floor",
          detail:
            "Cover all five immediately; an uncovered circle leaves Doom active and kills the party. More than one player can stand on a circle, but every circle must be occupied.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "ravens"],
          },
        },
        {
          id: "hades-captivity-gaols",
          type: "mechanic",
          placement: "support",
          mechanicName: "Captivity",
          command: "Kill the Aetherial Gaols before Chorus of the Lost.",
          see: "Two players are pulled into glowing dark prisons at the arena center",
          detail:
            "The trapped players cannot act. Swap to each target immediately; anyone still trapped when Chorus of the Lost resolves is executed.",
          cues: ["adds"],
          castBar: {
            abilityName: "Captivity",
            followupAbilityNames: ["Chorus of the Lost"],
            sourceIds: ["cgwiki", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky"],
          },
        },
        {
          id: "hades-arm-sweep",
          type: "mechanic",
          placement: "support",
          mechanicName: "Echoes of the Lost",
          command: "Run behind the arm Hades raises.",
          see: "Hades lifts one arm and stretches it across the arena",
          detail:
            "The sweep covers nearly the whole platform; the narrow space behind the outstretched arm is safe.",
          cues: ["cleave"],
          castBar: {
            abilityName: "Echoes of the Lost",
            sourceIds: ["cgwiki", "thonky", "ravens"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "ravens"],
          },
        },
        {
          id: "hades-line-safe-side",
          type: "mechanic",
          placement: "support",
          mechanicName: "Shadowstream → Polydegmon's Purgation",
          command: "Shadowstream: move to a flank; Purgation: take center.",
          see: "A dark orb forms before Hades's face, or both arms rise to strike the sides",
          detail:
            "Shadowstream fires straight ahead, while Polydegmon's Purgation hits both sides and leaves only the center column safe. Re-read the tell each time rather than relying on Hades's facing alone.",
          cues: ["lane", "sequence"],
          castBar: {
            abilityName: "Shadowstream",
            alternateAbilityNames: ["Polydegmon's Purgation"],
            sourceIds: ["cgwiki", "thonky", "twinfinite"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "twinfinite"],
          },
        },
        {
          id: "hades-bad-faith",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Bad Faith",
          command: "Stand behind a wall's blunt side.",
          see: "Two walls appear with arrows or sharp sides facing outward",
          detail:
            "Each wall fires a line attack from its sharp side. Use the protected side of either wall, not the direction its arrows indicate.",
          cues: ["lane"],
          castBar: {
            abilityName: "Bad Faith",
            sourceIds: ["thonky", "twinfinite", "ravens"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "twinfinite", "ravens"],
          },
        },
        {
          id: "hades-life-in-captivity",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Life in Captivity",
          command: "Fill the Active Time Maneuver gauge immediately.",
          see: "Chains bind the whole party and the active-time prompt appears",
          detail:
            "Rapidly press inputs until the gauge fills. The final burn follows, with persistent party damage and a Black Cauldron enrage.",
          cues: ["raidwide"],
          castBar: {
            abilityName: "Life in Captivity",
            followupAbilityNames: ["Black Cauldron"],
            sourceIds: ["thonky", "twinfinite"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "twinfinite"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Dying Gasp",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Dying_Gasp",
      kind: "wiki",
      revision: "retrieved-2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Dying Gasp — Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-dying-gasp",
      kind: "article",
      author: "Thonky",
      revision: "retrieved-2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ravens",
      title: "Dying Gasp, The",
      url: "https://ravensreminders.com/tldrguide/dying-gasp-the/",
      kind: "community",
      author: "Raven's Reminders",
      revision: "retrieved-2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "twinfinite",
      title: "FFXIV Shadowbringers: The Dying Gasp Trial Guide",
      url: "https://twinfinite.net/guides/ffxiv-shadowbringers-the-dying-gasp-trial-guide-spoiler-free/",
      kind: "article",
      author: "Ed McGlone",
      revision: "2019-07-08",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
