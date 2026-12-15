import type { EncounterGuide } from "../types";

/**
 * Stable duty and target identities are from current game data; BossMod and current practitioner
 * guides corroborate the sparse, reaction-first mechanics below. Objective indexes and live bridge
 * behavior remain deliberately unasserted.
 */
export const BARDAMS_METTLE_GUIDE = {
  schemaVersion: 3,
  id: "bardams-mettle-en-generated-1",
  dutyId: "cfc:240",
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
      id: "garula",
      order: 10,
      kind: "boss",
      name: "Garula",
      bossNameId: 6173,
      watch: {
        enterWhen: [{ type: "target", names: ["Garula"], nameIds: [6173] }],
      },
      cards: [
        {
          id: "garula-rush",
          type: "lead",
          placement: "lead",
          mechanicName: "Rush",
          command: "If targeted, run far from Garula.",
          see: "Garula fixes a long charge line on a player",
          detail:
            "Rush hits harder at close range. The target takes it to the edge while everyone else clears the lane; animals then begin their own telegraphed attacks.",
          cues: ["lane", "proximity"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "samurai-gamers", "bossmod"],
          },
        },
      ],
    },
    {
      id: "hunter-of-bardam",
      order: 20,
      kind: "boss",
      name: "Hunter of Bardam",
      bossNameId: 6180,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["hunter of Bardam"],
            nameIds: [6180],
          },
        ],
      },
      cards: [
        {
          id: "hunter-survival-trial",
          type: "lead",
          placement: "lead",
          mechanicName: "Survival trial",
          command: "Dodge everything; your actions are disabled.",
          see: "The Hunter of Bardam encounter begins",
          detail:
            "This is a survival trial, not a damage race. Two failed mechanics disable a player; the trial resets if every player is disabled.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ff14a", "samurai-gamers"],
          },
        },
        {
          id: "hunter-sacrifice-towers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Sacrifice",
          command: "Put one player in each tower.",
          see: "Three tower circles appear across the arena",
          detail:
            "An empty tower strikes the party. Spread early so each circle is covered before the hits resolve.",
          cues: ["spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ff14a", "bossmod"],
          },
        },
        {
          id: "hunter-meteor-impact",
          type: "mechanic",
          placement: "support",
          mechanicName: "Meteor Impact",
          command: "Hide behind the surviving Star Shard.",
          see: "Looming Shadow begins its long meteor fall",
          detail:
            "The remaining Star Shard is line-of-sight cover for the final meteor. Move behind it before the impact rather than standing beside it.",
          cues: ["raidwide", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ff14a", "bossmod"],
          },
        },
      ],
    },
    {
      id: "yol",
      order: 30,
      kind: "boss",
      name: "Yol",
      bossNameId: 6155,
      watch: {
        enterWhen: [{ type: "target", names: ["yol"], nameIds: [6155] }],
      },
      cards: [
        {
          id: "yol-flutterfall-spread",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Flutterfall",
          command: "Spread your marked circle from the party.",
          see: "A red marker appears over every player",
          detail:
            "Each marker resolves as a personal circle. Separate before they land so overlapping hits do not overwhelm the party.",
          cues: ["spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ff14a", "bossmod"],
          },
        },
        {
          id: "yol-eye-of-the-fierce",
          type: "lead",
          placement: "lead",
          mechanicName: "Eye of the Fierce",
          command: "Turn away from Yol.",
          see: "An eye appears as Yol prepares its gaze",
          detail:
            "Looking at Yol causes Confusion. Keep watching the feather lanes with your camera while your character faces away.",
          cues: ["lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ff14a", "bossmod"],
          },
        },
        {
          id: "yol-dive-during-adds",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Add phase dive",
          command: "When Yol appears at the edge, leave its flight line.",
          see: "Yol returns at an arena edge while eagles are active",
          detail:
            "Yol's pass through the arena has no floor telegraph. Keep the add pack controlled, but react to Yol's position and move out of its path.",
          cues: ["adds", "lane"],
          roleNotes: {
            tank: "Keep the eagles gathered while still leaving Yol's flight path.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ff14a", "arutora", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV datamining: ContentFinderCondition and BNpcName sheets",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Bardam's Mettle modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Stormblood/Dungeon/D03BardamsMettle",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "console-games-wiki",
      title: "Bardam's Mettle",
      url: "https://ffxiv.consolegameswiki.com/wiki/Bardam%27s_Mettle",
      kind: "wiki",
      revision: "retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ff14a",
      title: "Bardam's Mettle guide",
      url: "https://ff14a.net/dungeons-bardams-mettle",
      kind: "article",
      author: "攻略:ark",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "samurai-gamers",
      title: "Bardam's Mettle strategy guide",
      url: "https://jp.samurai-gamers.com/finalfantasy/ff14/ff14-bardamsmettle/",
      kind: "article",
      author: "SAMURAI GAMERS",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "arutora",
      title: "Bardam's Mettle guide",
      url: "https://arutora.com/12839",
      kind: "article",
      author: "ARUTORA",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
