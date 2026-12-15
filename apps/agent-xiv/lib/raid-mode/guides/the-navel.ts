import type { EncounterGuide } from "../types";

/**
 * Reaction-first guide for the level 34 normal story trial. Titan's Heart is
 * a one-way phase within the same encounter, so returning to Titan cannot
 * create a second boss swap.
 */
export const THE_NAVEL_GUIDE = {
  schemaVersion: 3,
  id: "the-navel-en-generated-1",
  dutyId: "cfc:57",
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
                names: ["Titan's heart"],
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
          command: "Leave the line before the cast finishes.",
          see: "A fiery line targets a player from Titan",
          detail: "Getting hit knocks you toward the missing edge of the platform.",
          cues: ["lane", "knockback"],
          castActionIds: [650],
          castBar: {
            abilityName: "Landslide",
            sourceIds: ["thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "pocket-guide", "bossmod"],
          },
        },
        {
          id: "geocrush-inner-edge",
          type: "mechanic",
          placement: "support",
          mechanicName: "Geocrush",
          command: "Stand just inside the red ring.",
          see: "Titan jumps away and the platform edge turns red",
          detail:
            "The red edge crumbles, while standing nearer the center takes more landing damage.",
          cues: ["proximity"],
          castActionIds: [651],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "pocket-guide", "bossmod"],
          },
        },
        {
          id: "heart-burn",
          type: "mechanic",
          placement: "support",
          mechanicName: "Titan's Heart",
          command: "Kill the Heart before Earthen Fury.",
          see: "Titan becomes untargetable and his Heart appears",
          detail:
            "This is a required burn phase. Earthen Fury wipes the party if the Heart remains.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "pocket-guide", "bossmod"],
          },
        },
        {
          id: "granite-gaol-free-player",
          type: "mechanic",
          placement: "support",
          mechanicName: "Granite Gaol",
          command: "Break the Gaol to free the trapped player.",
          see: "A party member is enclosed in a targetable rock",
          detail:
            "The trapped player cannot act; swap briefly to the Gaol, then resume the Heart when it is active.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "pocket-guide", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Navel",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Navel",
      kind: "wiki",
      revision: "oldid 1439383",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Navel — Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-navel",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pocket-guide",
      title: "The Navel (Normal)",
      url: "https://ffxiv.guide/arr/titan",
      kind: "article",
      author: "FFXIV Pocket Guide",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Navel",
      url: "https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Trial/T02TitanN/T02TitanN.cs",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
