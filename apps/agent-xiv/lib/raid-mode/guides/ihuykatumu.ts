import type { EncounterGuide } from "../types";

export const IHUYKATUMU_GUIDE = {
  schemaVersion: 3,
  id: "ihuykatumu-en-generated-1",
  dutyId: "cfc:826",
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
      id: "prime-punutiy",
      order: 10,
      kind: "boss",
      name: "Prime Punutiy",
      bossNameId: 12723,
      watch: {
        enterWhen: [{ type: "target", names: ["Prime Punutiy"], nameIds: [12723] }],
      },
      cards: [
        {
          id: "resurface-flytrap",
          type: "lead",
          placement: "lead",
          mechanicName: "Resurface",
          command: "Dodge the debris, then stand by the flytrap.",
          see: "Prime Punutiy retreats to the arena edge",
          detail:
            "After the cone and marked debris resolve, the flytrap's donut makes its center the safe spot. Do not stop after the debris; enter the donut before it resolves.",
          cues: ["sequence", "donut"],
          castActionIds: [36494, 36495, 36505],
          castBar: {
            abilityName: "Resurface",
            followupAbilityNames: ["Decay"],
            sourceIds: ["cgwiki", "icy-veins", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "thonky", "bossmod"],
          },
        },
      ],
    },
    {
      id: "drowsie",
      order: 20,
      kind: "boss",
      name: "Drowsie",
      bossNameId: 12716,
      watch: {
        enterWhen: [{ type: "target", names: ["Drowsie"], nameIds: [12716] }],
      },
      cards: [
        {
          id: "drowsy-dance-vines",
          type: "lead",
          placement: "lead",
          mechanicName: "Drowsy Dance",
          command: "Read each vine's facing; take the gap twice.",
          see: "Seeds sprout into vines with orange target rings",
          detail:
            "The vines cast forward line AoEs, then grow and can turn for a wider second Wallop. Re-check their facing after the first set instead of reusing the first safe spot.",
          cues: ["lane", "sequence"],
          castActionIds: [36477, 36479, 36482],
          castBar: {
            abilityName: "Drowsy Dance",
            followupAbilityNames: ["Wallop"],
            sourceIds: ["cgwiki", "icy-veins", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "thonky", "bossmod"],
          },
        },
      ],
    },
    {
      id: "apollyon",
      order: 30,
      kind: "boss",
      name: "Apollyon",
      bossNameId: 12711,
      watch: {
        enterWhen: [{ type: "target", names: ["Apollyon"], nameIds: [12711] }],
      },
      cards: [
        {
          id: "levinsickle-cones",
          type: "lead",
          placement: "lead",
          mechanicName: "Levinsickle",
          command: "Dodge the first cones, then move into them.",
          see: "Lightning puddles form after the opening circles",
          detail:
            "The two lightning pools fire successive cone sets. Choose a safe wedge, then use the first cones' cleared space for the next set while avoiding the lingering pools.",
          cues: ["sequence", "lane"],
          castActionIds: [36348, 36349, 36350, 36351],
          castBar: {
            abilityName: "Levinsickle",
            followupAbilityNames: ["Wing of Lightning"],
            sourceIds: ["cgwiki", "icy-veins", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "thonky", "game8", "bossmod"],
          },
        },
        {
          id: "windwhistle-starbursts",
          type: "mechanic",
          placement: "support",
          mechanicName: "Windwhistle",
          command: "Stay between the tornado's starburst lines.",
          see: "A moving tornado begins firing diffuse line telegraphs",
          detail:
            "Avoid the tornado itself and its repeating Cutting Wind lines; the boss can layer a line AoE and party spreads between those bursts.",
          cues: ["lane", "sequence"],
          castActionIds: [36359, 36360],
          castBar: {
            abilityName: "Windwhistle",
            sourceIds: ["cgwiki", "icy-veins", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "icy-veins", "thonky", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Ihuykatumu",
      url: "https://ffxiv.consolegameswiki.com/wiki/Ihuykatumu",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "Ihuykatumu Dungeon Guide and Loot List",
      url: "https://www.icy-veins.com/ffxiv/ihuykatumu-dungeon-guide",
      kind: "article",
      author: "Lyra",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "Ihuykatumu - Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/ihuykatumu",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game8",
      title: "Ihuykatumu Dungeon Guide",
      url: "https://game8.co/games/Final-Fantasy-XIV/archives/463181",
      kind: "article",
      author: "Game8",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod Ihuykatumu modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Dawntrail/Dungeon/D01Ihuykatumu",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
