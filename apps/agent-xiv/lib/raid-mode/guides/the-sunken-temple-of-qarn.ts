import type { EncounterGuide } from "../types";

/**
 * Covers the current, post-7.2 duty rework. Older Adjudicator and Avoirdupois strategies were
 * deliberately excluded.
 */
export const THE_SUNKEN_TEMPLE_OF_QARN_GUIDE = {
  schemaVersion: 3,
  id: "the-sunken-temple-of-qarn-en-generated-1",
  dutyId: "cfc:9",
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
      id: "temple-bees",
      order: 1,
      kind: "trash",
      name: "Temple Bees",
      cards: [
        {
          id: "temple-bee-final-sting",
          type: "duty-note",
          placement: "lead",
          when: "A Temple Bee begins Final Sting",
          severity: "wipe-risk",
          command: "Kill bees first; stun Final Sting if it starts.",
          see: "A Temple Bee stops to cast Final Sting at one player",
          detail:
            "Final Sting deals massive single-target damage. Focus each bee before the rest of its pack; a tank or melee stun can buy the group time to finish it.",
          cues: ["adds"],
          roleNotes: {
            tank: "Save Low Blow for Final Sting when a bee survives long enough to cast.",
            melee: "Leg Sweep can stop a Final Sting that the group will not kill in time.",
          },
          castBar: {
            abilityName: "Final Sting",
            sourceIds: ["bossmod", "xivapi-actions"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["qarn-wiki", "qarn-72-practitioner", "bossmod", "xivapi-actions"],
          },
        },
      ],
    },
    {
      id: "teratotaur",
      order: 10,
      kind: "boss",
      name: "Teratotaur",
      bossNameId: 1567,
      watch: {
        objectiveIndex: 0,
        enterWhen: [{ type: "target", names: ["Teratotaur"], nameIds: [1567] }],
      },
      cards: [
        {
          id: "teratotaur-mortal-ray",
          type: "lead",
          placement: "lead",
          mechanicName: "Mortal Ray",
          command: "Stun Mortal Ray—or touch the glowing orange plate.",
          see: "Teratotaur centers and begins casting Mortal Ray",
          detail:
            "If the cast completes, find the one orange square and stand well inside it until Doom disappears. A dim plate does nothing. Doom takes priority over the Wespes.",
          cues: ["sequence"],
          roleNotes: {
            tank: "Low Blow can stop Mortal Ray; Interject cannot.",
            melee: "Leg Sweep can stop Mortal Ray on reaction.",
          },
          castActionIds: [42229],
          castBar: {
            abilityName: "Mortal Ray",
            sourceIds: ["bossmod", "xivapi-actions"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["qarn-wiki", "qarn-72-practitioner", "bossmod", "xivapi-actions"],
          },
        },
        {
          id: "teratotaur-dung-wespes",
          type: "mechanic",
          placement: "support",
          mechanicName: "Dung Wespes",
          command: "Kill both Wespes before Final Sting finishes.",
          see: "The red alert announces that Dung Wespes joined the fight",
          detail:
            "Switch off the boss immediately, but cleanse an active Doom first. Stun Final Sting if a Wespe survives long enough to begin casting.",
          cues: ["adds"],
          castActionIds: [919],
          castBar: {
            abilityName: "Final Sting",
            sourceIds: ["bossmod", "xivapi-actions"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["qarn-wiki", "qarn-72-practitioner", "bossmod", "xivapi-actions"],
          },
        },
      ],
    },
    {
      id: "temple-guardian",
      order: 20,
      kind: "boss",
      name: "Temple Guardian",
      bossNameId: 1569,
      watch: {
        objectiveIndex: 1,
        enterWhen: [{ type: "target", names: ["Temple Guardian"], nameIds: [1569] }],
      },
      cards: [
        {
          id: "temple-guardian-soulstone",
          type: "lead",
          placement: "lead",
          mechanicName: "Golem Soulstone",
          command: "Break the Soulstone; burn the boss until it returns.",
          see: "A targetable Golem Soulstone appears on the Guardian's chest",
          detail:
            "The Guardian resists nearly all damage while its Soulstone is alive. Destroy it every time it reappears, then switch back to the boss during the vulnerable window.",
          cues: ["adds"],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["qarn-wiki", "qarn-72-practitioner", "bossmod"],
          },
        },
      ],
    },
    {
      id: "scales-of-judgment",
      order: 30,
      kind: "note",
      name: "Scales of Judgment",
      cards: [
        {
          id: "scales-skip-relics",
          type: "duty-note",
          placement: "lead",
          when: "The party reaches the Scales of Judgment",
          severity: "useful",
          command: "Skip relics; tip empty scales and kill the adds.",
          see: "Two empty pans and the Tip the Scales interaction",
          detail:
            "The Flame-left and Fruit-right solution only opens an extra treasure room. For normal progression, use empty scales, defeat the three Condemned, and continue to the boss.",
          cues: ["sequence", "adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["qarn-wiki", "qarn-72-practitioner"],
          },
        },
      ],
    },
    {
      id: "adjudicator",
      order: 40,
      kind: "boss",
      name: "Adjudicator",
      bossNameId: 1570,
      watch: {
        objectiveIndex: 4,
        enterWhen: [{ type: "target", names: ["Adjudicator"], nameIds: [1570] }],
      },
      cards: [
        {
          id: "adjudicator-verge-pulse",
          type: "lead",
          placement: "lead",
          mechanicName: "Mythril Chains → Verge Pulse",
          command: "Kill your tethered Verge; dodge, then help allies.",
          see: "A Mythril Verge pulls you in, binds you, and begins a long line cast",
          detail:
            "Attack the Verge holding you until the bind breaks, move out of its line before Verge Pulse finishes, then free any player whose Verge is still alive.",
          cues: ["adds", "lane"],
          castActionIds: [42241],
          castBar: {
            abilityName: "Verge Pulse",
            sourceIds: ["bossmod", "xivapi-actions"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["qarn-wiki", "qarn-72-practitioner", "bossmod", "xivapi-actions"],
          },
        },
        {
          id: "adjudicator-verge-line",
          type: "mechanic",
          placement: "support",
          mechanicName: "Free-standing Mythril Verges",
          command: "Kill every free Verge; keep dodging blue lines.",
          see: "Two or four untethered Mythril Verges appear",
          detail:
            "Their repeated Verge Line casts accelerate as Haste stacks and end in party damage if left alive. Switch off the boss and clear them first.",
          cues: ["adds", "lane"],
          castActionIds: [42244],
          castBar: {
            abilityName: "Verge Line",
            sourceIds: ["bossmod", "xivapi-actions"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["qarn-wiki", "qarn-72-practitioner", "bossmod", "xivapi-actions"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: The Sunken Temple of Qarn",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/b7a48152df9/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.51",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "qarn-wiki",
      title: "The Sunken Temple of Qarn — guide updated for 7.2",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Sunken_Temple_of_Qarn?oldid=1490646",
      kind: "wiki",
      revision: "oldid 1490646",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "qarn-72-practitioner",
      title: "Legacy Dungeon Changes — 7.2 Edition",
      url: "https://www.reddit.com/r/ffxivdiscussion/comments/1jjkm7u/legacy_dungeon_changes_72_edition/",
      kind: "community",
      author: "BlackmoreKnight and commenters",
      revision: "2025-03-25",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Sunken Temple of Qarn modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Dungeon/D08Qarn",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "xivapi-identity",
      title: "XIVAPI: CFC 9 and BNpcName rows 1567, 1569, 1570",
      url: "https://v2.xivapi.com/api/sheet/BNpcName?rows=1567,1569,1570&fields=Singular",
      kind: "game-data",
      revision: "game version c3f948214b90e498",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "xivapi-actions",
      title: "XIVAPI: Qarn reaction-cue Action rows",
      url: "https://v2.xivapi.com/api/sheet/Action?rows=919,42229,42241,42244&fields=Name,Cast100ms",
      kind: "game-data",
      revision: "game version c3f948214b90e498",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
