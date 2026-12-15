import type { EncounterGuide } from "../types";

/**
 * Identity and action IDs are verified from current game data and BossMod; player-facing
 * priorities are corroborated by guides.
 */
export const THE_AITIASCOPE_GUIDE = {
  schemaVersion: 3,
  id: "the-aitiascope-en-generated-1",
  dutyId: "cfc:786",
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
      id: "livia-the-undeterred",
      order: 10,
      kind: "boss",
      name: "Livia the Undeterred",
      bossNameId: 10290,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Livia the Undeterred"],
            nameIds: [10290],
          },
        ],
      },
      cards: [
        {
          id: "livia-aglaea-sequence",
          type: "lead",
          placement: "lead",
          mechanicName: "Aglaea Climb → Aglaea Shot",
          command: "Take the cone-safe side, then weave between shots",
          see: "Livia begins firing outer aethershots while a cone telegraph forms",
          detail:
            "Stay in the safe side of Aglaea Climb first, then use the gaps between the aethershot lines. The sequence repeats with another set of lines.",
          cues: ["lane", "sequence"],
          castActionIds: [25666, 25667, 25669],
          castBar: {
            abilityName: "Aglaea Climb",
            followupAbilityNames: ["Aglaea Shot"],
            sourceIds: ["nowff14", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["nowff14", "bossmod"],
          },
        },
        {
          id: "livia-odi-et-amo",
          type: "mechanic",
          placement: "support",
          mechanicName: "Odi et Amo",
          command: "Dodge your circle, then stack on the marked player",
          see: "Two players receive ground circles as Livia begins the cast",
          detail:
            "The circles resolve at the marked players' original positions; the following Ignis Odi is a party stack.",
          cues: ["spread", "stack"],
          castActionIds: [25675, 25676, 25677],
          castBar: {
            abilityName: "Odi et Amo",
            followupAbilityNames: ["Ignis Odi"],
            sourceIds: ["nowff14", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["nowff14", "bossmod"],
          },
        },
      ],
    },
    {
      id: "rhitahtyn-the-unshakable",
      order: 20,
      kind: "boss",
      name: "Rhitahtyn the Unshakable",
      bossNameId: 10292,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Rhitahtyn the Unshakable"],
            nameIds: [10292],
          },
        ],
      },
      cards: [
        {
          id: "rhitahtyn-shield-skewer",
          type: "lead",
          placement: "lead",
          mechanicName: "Vexillatio → Shield Skewer",
          command: "Enter the first drained crystal's empty alcove",
          see: "Wall crystals drain as Rhitahtyn casts a long center-line attack",
          detail:
            "Vexillatio leaves impassable side walls. Watch which crystal's gauge empties first and move into that alcove after it breaks; it is the safe space for Shield Skewer.",
          cues: ["lane", "sequence"],
          castActionIds: [25678, 25680],
          castBar: {
            abilityName: "Shield Skewer",
            sourceIds: ["icyveins", "nowff14", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icyveins", "nowff14", "bossmod"],
          },
        },
        {
          id: "rhitahtyn-shrapnel-skewer",
          type: "mechanic",
          placement: "support",
          mechanicName: "Shrapnel Shell with Shield Skewer",
          command: "Use the safe crystal alcove away from shrapnel",
          see: "Two slow Shrapnel Shell markers cross the arena during the wall phase",
          detail:
            "Choose the first-drained crystal's alcove on the side Shrapnel Shell does not cover. The moving shell markers explode into large repeated ground AoEs.",
          cues: ["lane", "sequence"],
          castActionIds: [25682, 25684, 25680],
          castBar: {
            abilityName: "Shrapnel Shell",
            followupAbilityNames: ["Shield Skewer"],
            sourceIds: ["icyveins", "nowff14", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icyveins", "nowff14", "bossmod"],
          },
        },
      ],
    },
    {
      id: "amon-the-undying",
      order: 30,
      kind: "boss",
      name: "Amon the Undying",
      bossNameId: 10293,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Amon the Undying"],
            nameIds: [10293],
          },
        ],
      },
      cards: [
        {
          id: "amon-curtain-call",
          type: "lead",
          placement: "lead",
          mechanicName: "Curtain Call",
          command: "Dodge the circles, then hide behind the ice",
          see: "Amon starts the long Curtain Call cast and an ice crystal forms mid-arena",
          detail:
            "Two player-targeted Eruption Forte circles occur during the cast. Do not stand in the crystal's spawn marker; break line of sight with the ice before Curtain Call resolves. Missing cover is fatal and bypasses invulnerability.",
          cues: ["sequence", "proximity"],
          castActionIds: [25702, 25704, 27756],
          castBar: {
            abilityName: "Curtain Call",
            sourceIds: ["cgwiki", "icyveins", "thonky", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icyveins", "thonky", "bossmod"],
          },
        },
        {
          id: "amon-thundaga-forte",
          type: "mechanic",
          placement: "support",
          mechanicName: "Thundaga Forte",
          command: "Start at the edge; step into the first fired lane",
          see: "A proximity hit lands in the center and lightning races through eight lanes",
          detail:
            "Take the initial proximity damage at range. Wait in a lane whose lightning reaches the edge later, then move into the already-fired neighboring lane.",
          cues: ["proximity", "sequence"],
          castActionIds: [25690, 25691, 25692],
          castBar: {
            abilityName: "Thundaga Forte",
            sourceIds: ["icyveins", "nowff14", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icyveins", "nowff14", "bossmod"],
          },
        },
        {
          id: "amon-firaga-forte",
          type: "mechanic",
          placement: "support",
          mechanicName: "Left / Right Firaga Forte",
          command: "Move to the cast-named side while facing Amon",
          see: "Amon casts Left Firaga Forte or Right Firaga Forte",
          detail:
            "The named side is safe from the party's perspective while facing the boss; it is opposite Amon's own left or right half-cleave.",
          cues: ["cleave"],
          castActionIds: [25696, 25697],
          castBar: {
            abilityName: "Left Firaga Forte",
            alternateAbilityNames: ["Right Firaga Forte"],
            sourceIds: ["cgwiki", "nowff14", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "nowff14", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Aitiascope",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Aitiascope",
      kind: "wiki",
      revision: "2026-07",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icyveins",
      title: "The Aitiascope Full Dungeon Guide",
      url: "https://www.icy-veins.com/ffxiv/the-aitiascope-full-dungeon-guide",
      kind: "article",
      author: "Lyra",
      revision: "2021-12-10",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Aitiascope — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-aitiascope",
      kind: "article",
      author: "Thonky",
      revision: "2021-12-10",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "nowff14",
      title: "The Aitiascope dungeon guide",
      url: "https://nowff14.blogspot.com/2022/01/The-Aitiascope.html",
      kind: "article",
      revision: "2023-03-06",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Aitiascope modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Endwalker/Dungeon/D05Aitiascope",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
