import type { EncounterGuide } from "../types";

/**
 * Identity and timed action IDs are verified from local game sheets and BossMod; reaction advice
 * is corroborated by current guides.
 */
export const THE_AERY_GUIDE = {
  schemaVersion: 3,
  id: "the-aery-en-generated-1",
  dutyId: "cfc:39",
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
      id: "rangda",
      order: 10,
      kind: "boss",
      name: "Rangda",
      bossNameId: 3452,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Rangda"],
            nameIds: [3452],
          },
        ],
      },
      cards: [
        {
          id: "rangda-ionospheric-charge",
          type: "lead",
          placement: "lead",
          mechanicName: "Ionospheric Charge",
          command: "Tethered player: touch a statue",
          see: "A tether links one player to Rangda as circle attacks appear",
          detail:
            "The statue takes the tether. Everyone else avoids the marked circles; failing to transfer it inflicts damage and Paralysis.",
          cues: ["sequence", "spread"],
          castActionIds: [3888],
          castBar: {
            abilityName: "Ionospheric Charge",
            sourceIds: ["thonky", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "rangda-electric-cachexia",
          type: "mechanic",
          placement: "support",
          mechanicName: "Electric Cachexia",
          command: "Move into Rangda's melee range",
          see: "Rangda begins the long Electric Cachexia cast",
          cues: ["donut"],
          castActionIds: [3889],
          castBar: {
            abilityName: "Electric Cachexia",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
      ],
    },
    {
      id: "gyascutus",
      order: 20,
      kind: "boss",
      name: "Gyascutus",
      bossNameId: 3455,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Gyascutus"],
            nameIds: [3455],
          },
        ],
      },
      cards: [
        {
          id: "gyascutus-inflammable-fumes",
          type: "lead",
          placement: "lead",
          mechanicName: "Inflammable Fumes",
          command: "Find a gap that also avoids the next AoE",
          see: "An unsafe outer ring and rotating fume circles appear",
          detail:
            "Stay out of the perimeter. The fumes explode with either Proximity Pyre (move away) or Ashen Ouroboros (move close), so solve both at once.",
          cues: ["sequence", "donut"],
          castActionIds: [30181, 30191, 30190],
          castBar: {
            abilityName: "Inflammable Fumes",
            followupAbilityNames: ["Proximity Pyre", "Ashen Ouroboros"],
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "gyascutus-body-slam",
          type: "mechanic",
          placement: "support",
          mechanicName: "Body Slam",
          command: "Stay near center · Use knockback immunity if needed",
          see: "Gyascutus begins casting Body Slam",
          detail: "The knockback can throw you into the unsafe outer ring.",
          cues: ["knockback"],
          castActionIds: [31234],
          castBar: {
            abilityName: "Body Slam",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
      ],
    },
    {
      id: "nidhogg",
      order: 30,
      kind: "boss",
      name: "Nidhogg",
      bossNameId: 3458,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Nidhogg"],
            nameIds: [3458],
          },
        ],
      },
      cards: [
        {
          id: "nidhogg-sable-price",
          type: "lead",
          placement: "lead",
          mechanicName: "The Sable Price",
          command: "Kill The Sable Price immediately",
          see: "A player is lifted into a glowing captive orb",
          detail:
            "The orb's Sable Weave cast kills its captive if it completes. Switch to it before returning to Nidhogg.",
          cues: ["adds"],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "nidhogg-hot-tail-wing",
          type: "mechanic",
          placement: "support",
          mechanicName: "Hot Tail / Hot Wing",
          command: "Tail: move off his facing · Wing: move under him",
          see: "Nidhogg casts Hot Tail or Hot Wing",
          detail:
            "Tail covers the length of his facing; Wing covers the lines beneath both wings. Also leave any eye-shaped circle marker under you.",
          cues: ["lane", "sequence"],
          castActionIds: [30196, 30194],
          castBar: {
            abilityName: "Hot Tail",
            alternateAbilityNames: ["Hot Wing"],
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "nidhogg-cauterize-roar",
          type: "mechanic",
          placement: "support",
          mechanicName: "Cauterize + Horrid Roar",
          command: "Take the safe lane and spread inside it",
          see: "Nidhogg leaves the arena for Cauterize as circles mark players",
          cues: ["lane", "spread"],
          castActionIds: [30198, 30200, 30202],
          castBar: {
            abilityName: "Cauterize",
            followupAbilityNames: ["Horrid Roar"],
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
          trust: {
            facts: "verified",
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
      title: "The Aery",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Aery",
      kind: "wiki",
      revision: "Updated for 6.2",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Aery — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-aery",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Aery encounter modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Heavensward/Dungeon/D03Aery",
      kind: "code",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV client data: Content Finder, BNpcName, and Action sheets",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} satisfies EncounterGuide;
