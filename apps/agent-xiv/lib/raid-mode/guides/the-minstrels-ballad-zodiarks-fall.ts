import type { EncounterGuide } from "../types";

/**
 * Covers the Extreme, level synced. Zodiark's BNpcName row and player-facing cast names/action
 * identities are locally verified; objective indexes and live phase transitions are not, so
 * tracking stays on the one boss surface.
 */
export const THE_MINSTRELS_BALLAD_ZODIARKS_FALL_GUIDE = {
  schemaVersion: 3,
  id: "the-minstrels-ballad-zodiarks-fall-en-generated-1",
  dutyId: "cfc:803",
  locale: "en",
  variant: "synced-extreme",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
  },
  sections: [
    {
      id: "zodiark-extreme",
      order: 10,
      kind: "boss",
      name: "Zodiark",
      watch: {
        enterWhen: [
          {
            type: "target",
            nameIds: [10456],
            names: ["Zodiark"],
          },
        ],
      },
      cards: [
        {
          id: "zodiark-ex-astral-eclipse",
          type: "lead",
          placement: "lead",
          mechanicName: "Astral Eclipse",
          command: "Read each sky grid; move through its two safe tiles",
          see: "Three 3×3 meteor grids appear in turn around the arena",
          detail:
            "Each grid has two empty cells. Map those empty cells to the matching arena edge, mirrored from the sky view; stand in the center of a safe cell, then solve the next grid. Be ready to leave the final meteor for the following mechanic.",
          cues: ["sequence"],
          castBar: {
            abilityName: "Astral Eclipse",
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
          id: "zodiark-ex-paradeigma-astral-flow",
          type: "mechanic",
          placement: "support",
          mechanicName: "Paradeigma + Astral Flow",
          command: "Solve the adds where the arena will rotate them",
          see: "Bird, behemoth, or python holograms appear before rotating arrows lift the party",
          detail:
            "Birds are donuts with safety on their runes; behemoths cover their quadrants; pythons fire down their rows or columns. Astral Flow rotates those adds 90°, but not Exoterikos sigils—choose a spot safe from both after the rotation.",
          cues: ["sequence", "lane"],
          castBar: {
            abilityName: "Astral Flow",
            alternateAbilityNames: ["Paradeigma"],
            sourceIds: ["icy-veins", "console-games-wiki", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "game-data", "bossmod"],
          },
        },
        {
          id: "zodiark-ex-styx",
          type: "mechanic",
          placement: "support",
          mechanicName: "Styx",
          command: "Stack tightly and mitigate every hit",
          see: "A stack marker appears as Zodiark begins casting Styx",
          detail:
            "Keep the whole party together until the multihit sequence finishes. It begins at six hits and gains a hit each time it returns, so plan stronger party mitigation and healing late.",
          cues: ["stack", "raidwide"],
          castBar: {
            abilityName: "Styx",
            sourceIds: ["icy-veins", "console-games-wiki", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "game-data", "bossmod"],
          },
        },
        {
          id: "zodiark-ex-ania",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ania",
          command: "Take the buster away; swap during the cast",
          see: "Zodiark begins casting Ania on the main tank",
          detail:
            "The hit is a small circle around its target and applies Umbral Rays/Vulnerability Up. The off tank provokes during the cast; everyone else stays clear of the target.",
          cues: ["tankbuster"],
          roleNotes: {
            tank: "Mitigate the hit and complete the swap during the cast.",
          },
          castBar: {
            abilityName: "Ania",
            sourceIds: ["icy-veins", "console-games-wiki", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "game-data", "bossmod"],
          },
        },
        {
          id: "zodiark-ex-rolling-darkness",
          type: "mechanic",
          placement: "support",
          mechanicName: "Rolling Darkness",
          command: "Kill the rear orbs first; finish before the gauge fills",
          see: "Zodiark disappears, four darkness orbs spawn, and Zodiark's Power begins filling",
          detail:
            "This is a hard add-phase check. Keep resolving the changing sigil patterns while destroying every orb; a full Zodiark's Power gauge wipes the party.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "bossmod"],
          },
        },
        {
          id: "zodiark-ex-exoterikos",
          type: "mechanic",
          placement: "support",
          mechanicName: "Exoterikos",
          command: "Read the sigil shape and take its safe side",
          see: "A purple triangle or pink square Arcane Sigil appears at an arena edge",
          detail:
            "A triangle is a wide cone from the sigil; a square covers its half of the arena. Later, Trimorphos resolves three sigils in their spawn order—solve one at a time.",
          cues: ["sequence"],
          castBar: {
            abilityName: "Exoterikos",
            alternateAbilityNames: ["Trimorphos Exoterikos"],
            sourceIds: ["icy-veins", "console-games-wiki", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "game-data", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "icy-veins",
      title: "Zodiark's Fall Extreme Trial Guide",
      url: "https://www.icy-veins.com/ffxiv/zodiarks-fall-extreme-trial-guide",
      kind: "article",
      author: "Clees",
      revision: "updated 2021-12-15; accessed 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "console-games-wiki",
      title: "The Minstrel's Ballad: Zodiark's Fall",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Minstrel%27s_Ballad%3A_Zodiark%27s_Fall",
      kind: "wiki",
      revision: "accessed 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV datamining: ContentFinderCondition, BNpcName, and Action sheets",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Ex1Zodiark encounter module",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Endwalker/Extreme/Ex1Zodiark",
      kind: "code",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
