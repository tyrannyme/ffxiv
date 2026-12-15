import type { EncounterGuide } from "../types";

/**
 * Identity and action IDs come from the current authoring packet and BossMod; player-facing
 * mechanics are corroborated by current dungeon guides.
 */
export const MISTWAKE_GUIDE = {
  schemaVersion: 3,
  id: "mistwake-en-generated-1",
  dutyId: "cfc:1064",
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
      id: "treno-catoblepas",
      order: 10,
      kind: "boss",
      name: "Treno Catoblepas",
      bossNameId: 14270,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Treno Catoblepas"],
            nameIds: [14270],
          },
        ],
      },
      cards: [
        {
          id: "catoblepas-bedeviling-light",
          type: "lead",
          placement: "lead",
          mechanicName: "Bedeviling Light",
          command: "Hide behind an intact rock",
          see: "Bedeviling Light is casting after the lightning circles",
          detail:
            "Keep at least one rock alive: lightning that hits a rock destroys it. The gaze is followed immediately by Earthquake, so heal and mitigate after taking cover.",
          cues: ["sequence", "raidwide"],
          castActionIds: [43330],
          castBar: {
            abilityName: "Bedeviling Light",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "catoblepas-thunder-ii",
          type: "mechanic",
          placement: "support",
          mechanicName: "Thunder II",
          command: "Spread into open floor away from rocks",
          see: "Personal and ground lightning circles appear together",
          detail:
            "Do not overlap a teammate's circle or clip a rock. Preserve cover for the following Bedeviling Light.",
          cues: ["spread"],
          castActionIds: [43331, 43332, 43333],
          castBar: {
            abilityName: "Thunder II",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
      ],
    },
    {
      id: "amdusias",
      order: 20,
      kind: "boss",
      name: "Amdusias",
      bossNameId: 14271,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Amdusias"],
            nameIds: [14271],
          },
        ],
      },
      cards: [
        {
          id: "amdusias-galloping-thunder",
          type: "lead",
          placement: "lead",
          mechanicName: "Galloping Thunder",
          command: "Dodge the first line, then use its cleared space",
          see: "Several charge lanes appear through the poison bubbles",
          detail:
            "Each charge sets off the bubbles it crosses after a delay. Move into a bubble's cleared area after it explodes instead of waiting among untouched bubbles.",
          cues: ["lane", "sequence"],
          castActionIds: [45346, 45347, 45349],
          castBar: {
            abilityName: "Galloping Thunder",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "amdusias-thunderclap-concerto",
          type: "mechanic",
          placement: "support",
          mechanicName: "Thunderclap Concerto",
          command: "Stand in the gap with no lightning orb",
          see: "Seven orbs surround Amdusias, leaving front or rear open",
          detail:
            "Later uses add personal circles; spread inside the open cone. The follow-up Thunder III is a three-hit stack, so stay grouped until all hits resolve.",
          cues: ["sequence", "spread"],
          castActionIds: [45341, 45336, 45342, 45337],
          castBar: {
            abilityName: "Thunderclap Concerto",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
      ],
    },
    {
      id: "thundergust-griffin",
      order: 30,
      kind: "boss",
      name: "Thundergust Griffin",
      bossNameId: 14288,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Thundergust Griffin"],
            nameIds: [14288],
          },
        ],
      },
      cards: [
        {
          id: "griffin-fulgurous-fall",
          type: "lead",
          placement: "lead",
          mechanicName: "Fulgurous Fall",
          command: "Stand near the line; let the knockback land inward",
          see: "A cross-arena line appears with arrows pointing away",
          detail:
            "The arena edge becomes dangerous after Thunderspark. Avoid the line from near its edge, then let the following knockback carry you toward safe interior floor; knockback immunity also works.",
          cues: ["lane", "knockback"],
          castActionIds: [45301, 45302, 47022],
          castBar: {
            abilityName: "Fulgurous Fall",
            followupAbilityNames: ["Electrifying Flight"],
            sourceIds: ["thonky", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "griffin-high-volts-roar",
          type: "mechanic",
          placement: "support",
          mechanicName: "High Volts → Thundering Roar",
          command: "Spread, then find a gap between every lightning line",
          see: "Personal circles become orbs as the boss and orbs show line arrows",
          detail:
            "First resolve your circle without overlapping the party or ground circles. Then check the boss's line and each orb's line before moving into a gap.",
          cues: ["spread", "lane"],
          castActionIds: [45292, 45295, 45296, 45297, 45298],
          castBar: {
            abilityName: "High Volts",
            followupAbilityNames: ["Thundering Roar"],
            sourceIds: ["thonky", "bossmod"],
          },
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
      title: "Mistwake",
      url: "https://ffxiv.consolegameswiki.com/wiki/Mistwake",
      kind: "wiki",
      revision: "oldid 1488780",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "Mistwake — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/mistwake",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Mistwake encounter modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Dawntrail/Dungeon/D12Mistwake",
      kind: "code",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} satisfies EncounterGuide;
