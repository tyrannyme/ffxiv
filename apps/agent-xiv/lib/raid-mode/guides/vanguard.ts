import type { EncounterGuide } from "../types";

/**
 * Identity and action IDs are checked against current local game data and BossMod; player-facing
 * priority is corroborated by current dungeon guides. No arena diagram is published: orientation
 * has not been live-verified.
 */
export const VANGUARD_GUIDE = {
  schemaVersion: 3,
  id: "vanguard-en-generated-1",
  dutyId: "cfc:831",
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
      id: "vanguard-commander-r8",
      order: 10,
      kind: "boss",
      name: "Vanguard commander R8",
      bossNameId: 12750,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Vanguard commander R8"],
            nameIds: [12750],
          },
        ],
      },
      cards: [
        {
          id: "commander-enhanced-mobility",
          type: "lead",
          placement: "lead",
          mechanicName: "Enhanced Mobility",
          command: "Read the blade, dodge the first slash, then move through.",
          see: "The commander marks a charge path and raises a wingblade",
          detail:
            "The blade's side determines whether the first sweep leaves the center or outside safe. Resolve that sweep, then move into the space the charge just vacated for the follow-up.",
          cues: ["cleave", "sequence"],
          castActionIds: [36559, 36560, 39140, 39141],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game8", "icy-veins", "bossmod"],
          },
        },
        {
          id: "commander-dispatch-sentries",
          type: "mechanic",
          placement: "support",
          mechanicName: "Dispatch",
          command: "Take a sentry gap, then move out of the next circles.",
          see: "Sentries appear around the arena edge",
          detail:
            "Dispatch can produce straight charges or expanding circles. Start in a gap for lines; when circles follow, use the space they leave instead of staying in the first safe spot.",
          cues: ["lane", "sequence"],
          castActionIds: [36568, 36569, 36570],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["game8", "icy-veins", "bossmod"],
          },
        },
      ],
    },
    {
      id: "protector",
      order: 20,
      kind: "boss",
      name: "Protector",
      bossNameId: 12757,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Protector"],
            nameIds: [12757],
          },
        ],
      },
      cards: [
        {
          id: "protector-motion-sensor",
          type: "lead",
          placement: "lead",
          mechanicName: "Motion Sensor",
          command: "Dodge the lasers, then stop before your bomb expires.",
          see: "An Acceleration Bomb countdown appears while turrets fire lines",
          detail:
            "Keep moving through the laser pattern, but be fully still when the personal countdown reaches zero. Moving at expiry detonates the bomb.",
          cues: ["lane", "sequence"],
          castActionIds: [37150, 37151],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "game8", "bossmod"],
          },
        },
      ],
    },
    {
      id: "zander-the-snakeskinner",
      order: 30,
      kind: "boss",
      name: "Zander the Snakeskinner",
      bossNameId: 12752,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Zander the Snakeskinner"],
            nameIds: [12752],
          },
        ],
      },
      cards: [
        {
          id: "zander-soulbane-saber",
          type: "lead",
          placement: "lead",
          mechanicName: "Soulbane Saber",
          command: "Dodge the line, then cross to the unlit half.",
          see: "A wide line telegraph cuts the arena and its side begins glowing",
          detail:
            "The initial line is followed by a delayed explosion covering its glowing half. Do not settle after the first dodge; cross the line after it resolves.",
          cues: ["cleave", "sequence"],
          castActionIds: [36574, 36575],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game8", "icy-veins", "thonky", "bossmod"],
          },
        },
        {
          id: "zander-syntheslither",
          type: "mechanic",
          placement: "support",
          mechanicName: "Syntheslither",
          command: "Take the opposite side of each sword's cone.",
          see: "Zander traces an orange path with sword markers",
          detail:
            "Each sword marker becomes a cone as Zander travels the path. Read the first cone early and alternate sides with the successive cleaves.",
          cues: ["cleave", "sequence"],
          castActionIds: [36579, 36584],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game8", "icy-veins", "thonky", "bossmod"],
          },
        },
        {
          id: "zander-slitherbane",
          type: "mechanic",
          placement: "support",
          mechanicName: "Slitherbane Foreguard / Rearguard",
          command: "Avoid the named front or rear cleave, then cross the flames.",
          see: "Zander casts Foreguard or Rearguard with the Soulbane line",
          detail:
            "The named cleave adds a front or rear half-room hit to Soulbane Saber's line-and-delayed-flame sequence. Clear the first combined hit, then move across before the delayed half detonates.",
          cues: ["cleave", "sequence"],
          castActionIds: [36589, 36590, 36592, 36593],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game8", "icy-veins", "thonky", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game8",
      title: "Vanguard Dungeon Guide",
      url: "https://game8.co/games/Final-Fantasy-XIV/archives/463187",
      kind: "article",
      author: "Game8 Walkthrough Team",
      revision: "2024-11-29",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "Vanguard Full Dungeon Guide",
      url: "https://www.icy-veins.com/ffxiv/vanguard-full-dungeon-guide",
      kind: "article",
      author: "Lyra",
      revision: "2024-06-29",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "Vanguard — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/vanguard",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Vanguard modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Dawntrail/Dungeon/D04Vanguard",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
