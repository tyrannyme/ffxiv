import type { EncounterGuide } from "../types";

/**
 * Covers the current, post-6.1 duty. Encounter names and BNpcName IDs are verified against current
 * game data; live tracking is pending.
 */
export const BRAYFLOXS_LONGSTOP_GUIDE = {
  schemaVersion: 3,
  id: "brayfloxs-longstop-en-generated-1",
  dutyId: "cfc:8",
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
      id: "great-yellow-pelican",
      order: 10,
      kind: "boss",
      name: "Great Yellow Pelican",
      bossNameId: 1280,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Great Yellow Pelican"],
            nameIds: [1280],
          },
        ],
      },
      cards: [
        {
          id: "pelican-back-adds",
          type: "lead",
          placement: "lead",
          mechanicName: "Violet Back / Sable Back adds",
          command: "Kill the back adds first; turn every breath away.",
          see: "Three adds at the pull, then another three-add wave",
          detail:
            "The Violet Backs apply Poison with their cones; the later Sable Back can inflict Sleep. Burn each wave before returning to the pelican.",
          cues: ["adds", "cleave"],
          roleNotes: {
            tank: "Gather the adds and face their breath cones away from the party.",
            healer: "Esuna Poison or Sleep when a breath catches someone.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "game8-jp"],
          },
        },
      ],
    },
    {
      id: "inferno-drake",
      order: 20,
      kind: "boss",
      name: "Inferno Drake",
      bossNameId: 1284,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Inferno Drake"],
            nameIds: [1284],
          },
        ],
      },
      cards: [
        {
          id: "drake-tempest-biast",
          type: "lead",
          placement: "lead",
          mechanicName: "Tempest Biast",
          command: "Kill the Biast and stay away from Brayflox.",
          see: "A Tempest Biast spawns and chases Brayflox",
          detail:
            "Take the add off Brayflox and defeat it. When Brayflox runs to a party member, spread away from her so the drake's next cleave does not catch the group.",
          cues: ["adds", "cleave"],
          roleNotes: {
            tank: "Pick up the Tempest Biast while keeping the drake faced away.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "game8-jp"],
          },
        },
      ],
    },
    {
      id: "hellbender",
      order: 30,
      kind: "boss",
      name: "Hellbender",
      bossNameId: 1286,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Hellbender"],
            nameIds: [1286],
          },
        ],
      },
      cards: [
        {
          id: "hellbender-queer-bubble",
          type: "lead",
          placement: "lead",
          mechanicName: "Queer Bubble",
          command: "Break the Queer Bubble immediately.",
          see: "A party member is encased and the bubble becomes targetable",
          detail:
            "Effluvium binds one player inside a targetable add and heavily suppresses their damage and healing. Swap to the bubble until the player is free.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "game8-jp", "ffxiv-data"],
          },
        },
      ],
    },
    {
      id: "aiatar",
      order: 40,
      kind: "boss",
      name: "Aiatar",
      bossNameId: 1279,
      watch: {
        enterWhen: [{ type: "cast", actionIds: [28656] }],
      },
      cards: [
        {
          id: "aiatar-toxic-vomit",
          type: "lead",
          placement: "lead",
          mechanicName: "Toxic Vomit",
          command: "Leave the pods; cross back after the first burst.",
          see: "Poison pods land, grow, and begin covering the floor",
          detail:
            "The pods explode in much larger circles than their landing markers. From the second Toxic Vomit onward, a second set follows: wait for the first circles to vanish, then move into their old space before the later set explodes.",
          cues: ["poison", "sequence"],
          castActionIds: [28656],
          castBar: {
            abilityName: "Toxic Vomit",
            sourceIds: ["bossmod", "ffxiv-data"],
          },
          roleNotes: {
            healer: "Esuna Poison from anyone clipped by a pod or breath.",
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "game8-jp", "bossmod", "ffxiv-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: Brayflox's Longstop",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/e371c7ab919/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.5",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Brayflox's Longstop",
      url: "https://ffxiv.consolegameswiki.com/wiki/Brayflox%27s_Longstop",
      kind: "wiki",
      revision: "oldid 1486073",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "Brayflox's Longstop Dungeon Guide",
      url: "https://www.icy-veins.com/ffxiv/brayfloxs-longstop-dungeon-guide",
      kind: "article",
      author: "Hana",
      revision: "2023-07-05",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game8-jp",
      title: "Brayflox's Longstop Strategy Guide",
      url: "https://game8.jp/ff14/297349",
      kind: "article",
      author: "Game8",
      revision: "2025-11-20",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxiv-data",
      title: "FFXIV English game-data sheets",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Aiatar module",
      url: "https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Dungeon/D07Brayflox/D074Aiatar.cs",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
