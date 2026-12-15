import type { EncounterGuide } from "../types";

/**
 * Encounter identity and action IDs are verified against current game data and BossMod; visible
 * priority is synthesized from current guides.
 */
export const SNOWCLOAK_GUIDE = {
  schemaVersion: 3,
  id: "snowcloak-en-generated-1",
  dutyId: "cfc:27",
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
      id: "wandil",
      order: 10,
      kind: "boss",
      name: "Wandil",
      bossNameId: 3038,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Wandil"],
            nameIds: [3038],
          },
        ],
      },
      cards: [
        {
          id: "wandil-snow-drift",
          type: "lead",
          placement: "lead",
          mechanicName: "Snow Drift",
          command: "Keep moving until the delayed hit lands",
          see: "Wandil begins casting Snow Drift",
          detail:
            "Stopping during the delayed hit adds Frozen; four stacks cause Deep Freeze. Keep moving even after the cast finishes.",
          cues: ["raidwide"],
          castActionIds: [3080, 3079],
          castBar: {
            abilityName: "Snow Drift",
            sourceIds: ["cgwiki", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "wandil-frost-bombs",
          type: "mechanic",
          placement: "support",
          mechanicName: "Frost Bombs",
          command: "Kill Frost Bombs before they self-destruct",
          see: "Frost Bomb adds appear around the arena",
          detail:
            "An unchecked bomb uses Hypothermal Combustion, adding party damage and another Frozen stack.",
          cues: ["adds", "raidwide"],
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
      id: "yeti",
      order: 20,
      kind: "boss",
      name: "Yeti",
      bossNameId: 3040,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["yeti"],
            nameIds: [3040],
          },
        ],
      },
      cards: [
        {
          id: "yeti-spin",
          type: "lead",
          placement: "lead",
          mechanicName: "Spin",
          command: "Leave the center, then step back in",
          see: "Yeti begins casting Spin",
          detail:
            "The point-blank circle is immediately followed by a donut. Move into the center as the first hit clears.",
          cues: ["donut", "sequence"],
          castActionIds: [29586, 29591],
          castBar: {
            abilityName: "Spin",
            sourceIds: ["cgwiki", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "yeti-frozen-spike",
          type: "mechanic",
          placement: "support",
          mechanicName: "Frozen Spike",
          command: "Spread your marked circle from the party",
          see: "An ice marker appears over every player",
          cues: ["spread"],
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
      id: "fenrir",
      order: 30,
      kind: "boss",
      name: "Fenrir",
      bossNameId: 3044,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Fenrir"],
            nameIds: [3044],
          },
        ],
      },
      cards: [
        {
          id: "fenrir-lunar-cry",
          type: "lead",
          placement: "lead",
          mechanicName: "Lunar Cry",
          command: "Hide behind a safe icicle, then run away",
          see: "Icicles land and Fenrir begins casting Lunar Cry",
          detail:
            "On the repeat, use the icicle that stays blue; the other three turn pink and shatter. The surviving icicle explodes as Lunar Cry ends, so leave it immediately.",
          cues: ["sequence", "proximity"],
          castActionIds: [29599, 29648, 29601],
          castBar: {
            abilityName: "Lunar Cry",
            sourceIds: ["cgwiki", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "fenrir-heavensward-roar",
          type: "mechanic",
          placement: "support",
          mechanicName: "Heavensward Roar",
          command: "Move to Fenrir's side or rear",
          see: "Fenrir faces a player and begins casting Heavensward Roar",
          detail: "The long frontal cone has no floor telegraph.",
          cues: ["cleave"],
          castActionIds: [29593],
          castBar: {
            abilityName: "Heavensward Roar",
            sourceIds: ["cgwiki", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Snowcloak",
      url: "https://ffxiv.consolegameswiki.com/mediawiki/index.php?title=Snowcloak&oldid=1438977",
      kind: "wiki",
      revision: "oldid 1438977",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "Snowcloak — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/snowcloak",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Snowcloak modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Dungeon/D26Snowcloak",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
