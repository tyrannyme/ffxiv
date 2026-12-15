import type { EncounterGuide } from "../types";

/**
 * The three high-consequence control mechanics are deliberately prioritized over the dungeon's
 * ordinary telegraphed AOEs.
 */
export const THE_GREAT_GUBAL_LIBRARY_GUIDE = {
  schemaVersion: 3,
  id: "the-great-gubal-library-en-generated-1",
  dutyId: "cfc:31",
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
      id: "spandule-misery",
      order: 1,
      kind: "trash",
      name: "Spandules",
      cards: [
        {
          id: "spandule-misery-comfort",
          type: "duty-note",
          placement: "lead",
          when: "A Spandule leaves a player with Misery",
          severity: "important",
          command: "Use /comfort beside them to remove Misery.",
          see: "A player has the Misery debuff after the Spandule pull",
          detail:
            "Misery increases damage taken and cannot be removed with Esuna. Stand within 10 yalms of the affected player and use the /comfort emote instead.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["thonky", "status-data"],
          },
        },
      ],
    },
    {
      id: "demon-tome",
      order: 10,
      kind: "boss",
      name: "demon tome",
      bossNameId: 3923,
      watch: {
        objectiveIndex: 0,
        enterWhen: [{ type: "target", names: ["demon tome"], nameIds: [3923] }],
      },
      cards: [
        {
          id: "demon-tome-disclosure",
          type: "lead",
          placement: "lead",
          mechanicName: "Disclosure after Words of Winter",
          command: "Slide around the Tome to its back side.",
          see: "The frozen Tome glows and begins casting Disclosure",
          detail:
            "Disclosure kills anyone left in front. With the floor frozen, make small deliberate inputs: slide sideways into a fence, then forward past the Tome. Avoid the earlier purple lanes so Slow does not cost the crossing.",
          cues: ["sequence"],
          castActionIds: [3518, 4818, 3961],
          castBar: {
            abilityName: "Disclosure",
            sourceIds: ["cgwiki", "thonky", "bossmod", "action-data"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod", "action-data"],
          },
        },
      ],
    },
    {
      id: "byblos",
      order: 20,
      kind: "boss",
      name: "Byblos",
      bossNameId: 3925,
      watch: {
        objectiveIndex: 1,
        enterWhen: [{ type: "target", names: ["Byblos"], nameIds: [3925] }],
      },
      cards: [
        {
          id: "byblos-page-orbs",
          type: "lead",
          placement: "lead",
          mechanicName: "Page 64 orbs",
          command: "Kill Page 64s; drag each orb through Byblos.",
          see: "Byblos becomes invulnerable on its book and two Page 64s appear",
          detail:
            "Each dead Page 64 leaves an orb tethered to a player. Route it directly through Byblos to end its invulnerability. After the first phase, oil clouds destroy the orb—clear a safe path before moving it.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "byblos-head-down",
          type: "mechanic",
          placement: "support",
          mechanicName: "Head Down",
          command: "If targeted, move close to Byblos and share it.",
          see: "Byblos targets a player and begins casting Head Down",
          detail:
            "The charge hits everyone in its path. Staying close shortens its path, letting the party share the damage instead of leaving one player to take it alone.",
          cues: ["line-stack"],
          castActionIds: [4163],
          castBar: {
            abilityName: "Head Down",
            sourceIds: ["cgwiki", "thonky", "bossmod", "action-data"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod", "action-data"],
          },
        },
      ],
    },
    {
      id: "everliving-bibliotaph",
      order: 30,
      kind: "boss",
      name: "the Everliving Bibliotaph",
      bossNameId: 3930,
      watch: {
        objectiveIndex: 2,
        enterWhen: [
          {
            type: "target",
            names: ["the Everliving Bibliotaph"],
            nameIds: [3930],
          },
        ],
      },
      cards: [
        {
          id: "bibliotaph-void-call-platforms",
          type: "lead",
          placement: "lead",
          mechanicName: "Void Call",
          command: "Cover every lit platform; match its light count.",
          see: "Void Call lights the floor platforms with one, two, or three columns",
          detail:
            "Put that many players on each platform to cancel it, then move to the next still-lit one. An uncovered platform spawns an add.",
          cues: ["adds", "sequence"],
          castActionIds: [3524],
          castBar: {
            abilityName: "Void Call",
            sourceIds: ["cgwiki", "thonky", "bossmod", "action-data"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod", "action-data"],
          },
        },
        {
          id: "bibliotaph-void-spark-baits",
          type: "mechanic",
          placement: "support",
          mechanicName: "Void Spark baits",
          command: "Bait your marker between platforms; never re-enter it.",
          see: "A target marker appears over a player",
          detail:
            "The marker leaves a pulsing Void Spark that repeatedly applies Vulnerability Up. Keep it off the platform circles and away from the party, then treat its area as unsafe.",
          cues: ["spread", "poison"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Great Gubal Library",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Great_Gubal_Library",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Great Gubal Library — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-great-gubal-library",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "status-data",
      title: "FFXIV game data: Misery status",
      url: "https://beta.xivapi.com/api/1/sheet/Status/430",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "action-data",
      title: "FFXIV game data: Great Gubal Library actions and cast times",
      url: "https://beta.xivapi.com/api/1/sheet/Action?rows=3517,3518,3519,3520,3521,3524,3528,3529,3535,3961,4158,4163,4165,4818,5058&fields=Name,Cast100ms",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Great Gubal Library modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Heavensward/Dungeon/D05GreatGubalLibrary",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
