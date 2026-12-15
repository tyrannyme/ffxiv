import type { EncounterGuide } from "../types";

/**
 * Reaction-first guide for the level 50 story trial. The targetable heart is
 * modeled as a phase of Titan's encounter, not as a second boss.
 */
export const THE_NAVEL_HARD_GUIDE = {
  schemaVersion: 3,
  id: "the-navel-hard-en-generated-1",
  dutyId: "cfc:60",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "phased-single-boss",
  },
  sections: [
    {
      id: "titan",
      order: 10,
      kind: "boss",
      name: "Titan",
      bossNameId: 1801,
      watch: {
        enterWhen: [{ type: "target", names: ["Titan"], nameIds: [1801] }],
        phases: [
          {
            id: "titan-opening",
            order: 1,
            name: "Titan",
            enterWhen: [{ type: "target", names: ["Titan"], nameIds: [1801] }],
          },
          {
            id: "titans-heart",
            order: 2,
            name: "Titan's Heart",
            enterWhen: [
              {
                type: "target",
                names: ["Titan's Heart"],
                nameIds: [1802],
              },
            ],
          },
        ],
      },
      cards: [
        {
          id: "landslide-leave-line",
          type: "lead",
          placement: "lead",
          mechanicName: "Landslide",
          command: "Leave the line now. It can knock you off.",
          see: "A long line appears in front of Titan",
          detail:
            "Treat the line as the priority even when bombs or puddles overlap it. The knockback can throw you off the shrinking platform.",
          cues: ["lane", "knockback"],
          castActionIds: [1364],
          castBar: {
            abilityName: "Landslide",
            sourceIds: ["bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "heart-dps-check",
          type: "mechanic",
          placement: "support",
          mechanicName: "Titan's Heart",
          command: "Target the Heart. Break Gaols, then resume.",
          see: "Titan becomes untargetable and his Heart appears",
          detail:
            "Destroy the Heart before Earthen Fury or the party wipes. If someone is trapped, free them first and return to the Heart immediately.",
          cues: ["adds", "raidwide"],
          castActionIds: [1366],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "bombs-spawn-order",
          type: "mechanic",
          placement: "support",
          mechanicName: "Bomb Boulders",
          command: "Start by the last bombs. Move into the first blast.",
          see: "Bombs drop in a visible order around the platform",
          detail:
            "The bombs detonate in their spawn order. Wait beside a late bomb, dodge any Landslide, then move into space cleared by an early explosion.",
          cues: ["sequence"],
          castActionIds: [1052],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "geocrush-inside-ring",
          type: "mechanic",
          placement: "support",
          mechanicName: "Geocrush",
          command: "Hug the red ring from the inside.",
          see: "Titan jumps away and the outer floor turns red",
          detail:
            "Closer to the edge means less landing damage, but the marked outer ring collapses. Stay just inside its inner border.",
          cues: ["proximity"],
          castActionIds: [1365],
          castBar: {
            abilityName: "Geocrush",
            sourceIds: ["bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "granite-gaol",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Granite Gaol",
          command: "Break the Gaol before its cast finishes.",
          see: "A party member is sealed inside a targetable rock",
          detail:
            "The trapped player cannot act. Destroy the Gaol before Granite Sepulchre resolves; the resulting Damage Down can be cleansed.",
          cues: ["adds"],
          castActionIds: [645, 1477],
          castBar: {
            abilityName: "Granite Sepulchre",
            sourceIds: ["bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "mountain-buster",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Mountain Buster",
          command: "Face Titan away. Mitigate the uncast cleave.",
          see: "Earthen Fury ends and Titan becomes targetable again",
          detail:
            "Mountain Buster has no cast bar and hits in front of Titan. Only the active tank should be in front.",
          cues: ["tankbuster", "cleave"],
          castActionIds: [643],
          roleNotes: {
            tank: "Keep Titan facing away from the party and hold mitigation for this hit.",
            healer: "Expect a sharp, uncast hit on the active tank after the Heart phase.",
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
      id: "lodestone",
      title: "Eorzea Database: The Navel (Hard)",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/349d6ca4465/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.55",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Navel (Hard)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Navel_(Hard)",
      kind: "wiki",
      revision: "oldid 1439385",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Navel (Hard) — Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-navel-hard",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Navel (Hard)",
      url: "https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Trial/T07TitanH/T07TitanH.cs",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
