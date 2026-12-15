import type { EncounterGuide } from "../types";

/**
 * Identity and action IDs are verified against current game data and BossMod; high-consequence
 * player actions are corroborated by current practitioner guides.
 */
export const YUWEYAWATA_FIELD_STATION_GUIDE = {
  schemaVersion: 3,
  id: "yuweyawata-field-station-en-generated-1",
  dutyId: "cfc:1008",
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
      id: "lindblum-zaghnal",
      order: 10,
      kind: "boss",
      name: "Lindblum Zaghnal",
      bossNameId: 13623,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Lindblum Zaghnal"],
            nameIds: [13623],
          },
        ],
      },
      cards: [
        {
          id: "lindblum-electrope-priority",
          type: "lead",
          placement: "lead",
          mechanicName: "Raw Electrope",
          command: "Kill the fullest Electrope first.",
          see: "Raw Electropes rise with filling progress bars",
          detail:
            "Dodge the circle telegraphs while burning each add before its Electrify finishes. Two simultaneous completes can wipe the party.",
          cues: ["adds", "raidwide"],
          castActionIds: [40634],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "game8", "bossmod"],
          },
        },
      ],
    },
    {
      id: "overseer-kanilokka",
      order: 20,
      kind: "boss",
      name: "Overseer Kanilokka",
      bossNameId: 13634,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Overseer Kanilokka"],
            nameIds: [13634],
          },
        ],
      },
      cards: [
        {
          id: "kanilokka-lost-hope-wall",
          type: "lead",
          placement: "lead",
          mechanicName: "Lost Hope → Necrohazard",
          command: "Steer through a path and reach the wall.",
          see: "A spinning hand appears and three paths open to the edge",
          detail:
            "Your movement follows the hand's current direction. Use short taps to enter a clear path, avoid the dark floor, and get all the way to the wall before the central proximity hit.",
          cues: ["proximity", "sequence"],
          castActionIds: [40645, 40646],
          castBar: {
            abilityName: "Lost Hope",
            followupAbilityNames: ["Necrohazard"],
            sourceIds: ["cgwiki", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "game8", "nowff14", "bossmod"],
          },
        },
      ],
    },
    {
      id: "lunipyati",
      order: 30,
      kind: "boss",
      name: "Lunipyati",
      bossNameId: 13610,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Lunipyati"],
            nameIds: [13610],
          },
        ],
      },
      cards: [
        {
          id: "lunipyati-beastly-roar-ring",
          type: "lead",
          placement: "lead",
          mechanicName: "Beastly Roar",
          command: "Run the ring ahead of the incoming circles.",
          see: "A proximity marker lands at the boss, then circles race around the ring",
          detail:
            "First move to the far side for the proximity hit. Sprint around the outer ring before the circling AoEs catch you; the center is a lethal hole after Crater Carve.",
          cues: ["proximity", "sequence"],
          castActionIds: [40610, 40611],
          castBar: {
            abilityName: "Beastly Roar",
            sourceIds: ["cgwiki", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "game8", "nowff14", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Yuweyawata Field Station",
      url: "https://ffxiv.consolegameswiki.com/wiki/Yuweyawata_Field_Station",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game8",
      title: "Yuweyawata Field Station guide",
      url: "https://game8.jp/ff14/641319",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "nowff14",
      title: "Yuweyawata Field Station guide",
      url: "https://nowff14.blogspot.com/2024/11/FF14-Yuweyawata-Field-Station.html",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Yuweyawata Field Station modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Dawntrail/Dungeon/D09Yuweyawata",
      kind: "code",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
