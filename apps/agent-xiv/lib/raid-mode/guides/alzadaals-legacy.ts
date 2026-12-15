import type { EncounterGuide } from "../types";

/**
 * Local game sheets verify duty and target identities; practitioner guides corroborate the
 * player-facing responses.
 */
export const ALZADAALS_LEGACY_GUIDE = {
  schemaVersion: 3,
  id: "alzadaals-legacy-en-generated-1",
  dutyId: "cfc:844",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T13:19:02.000Z",
  tracking: {
    mode: "sequence",
  },
  sections: [
    {
      id: "alzadaals-rampart",
      order: 5,
      kind: "trash",
      name: "Alzadaal's Rampart",
      cards: [
        {
          id: "rampart-reinforcements",
          type: "duty-note",
          placement: "lead",
          when: "Alzadaal's Rampart starts summoning",
          severity: "important",
          command: "Focus the Rampart while cleaving the adds.",
          see: "The Rampart tethers to the wall and calls reinforcements",
          detail:
            "It keeps summoning until it dies. Burn it down promptly to keep the pull from growing.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "icy-veins"],
          },
        },
      ],
    },
    {
      id: "ambujam",
      order: 10,
      kind: "boss",
      name: "Ambujam",
      bossNameId: 11241,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Ambujam"],
            nameIds: [11241],
          },
        ],
      },
      cards: [
        {
          id: "ambujam-tentacle-dig",
          type: "lead",
          placement: "lead",
          mechanicName: "Tentacle Dig",
          command: "Follow the ripples, then leave where they stop.",
          see: "A tentacle burrows and its path ripples through the water",
          detail:
            "Keep away from the moving path; the tentacle erupts in a large circle at its destination. Later, read both tentacles independently.",
          cues: ["sequence", "poison"],
          castActionIds: [28501, 28505],
          castBar: {
            abilityName: "Tentacle Dig",
            sourceIds: ["thonky", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "twinfinite", "icy-veins", "bossmod"],
          },
        },
      ],
    },
    {
      id: "armored-chariot",
      order: 20,
      kind: "boss",
      name: "Armored Chariot",
      bossNameId: 11239,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Armored Chariot"],
            nameIds: [11239],
          },
        ],
      },
      cards: [
        {
          id: "armored-chariot-articulated-bits",
          type: "lead",
          placement: "lead",
          mechanicName: "Articulated Bits",
          command: "Start by a 2-marked claw; move into the first wave.",
          see: "Edge claws show 1 or 2 markers as the boss gains side shields",
          detail:
            "Avoid the boss's persistent center puddle, the marked claw quadrants, and its shield-facing cones. After the 1-marked wave fires, take that newly safe quadrant. Later patterns can fire together; re-read every claw lane.",
          cues: ["lane", "sequence"],
          castActionIds: [28441],
          castBar: {
            abilityName: "Articulated Bits",
            sourceIds: ["thonky", "icy-veins", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "twinfinite", "icy-veins", "game8-jp", "bossmod"],
          },
        },
      ],
    },
    {
      id: "kapikulu",
      order: 30,
      kind: "boss",
      name: "Kapikulu",
      bossNameId: 11238,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Kapikulu"],
            nameIds: [11238],
          },
        ],
      },
      cards: [
        {
          id: "kapikulu-spin-out",
          type: "lead",
          placement: "lead",
          mechanicName: "Spin Out",
          command: "Steer early and wide; stay off every spike.",
          see: "Square spike telegraphs appear and a hand points above you",
          detail:
            "You cannot stop moving and turns lag behind your input. Make gradual corrections around the outer and inner spikes. On later casts, turn away as Kapikulu dashes to an edge for Basting Blade.",
          cues: ["sequence", "lane"],
          castActionIds: [28515, 28520],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "twinfinite", "icy-veins", "bossmod"],
          },
        },
        {
          id: "kapikulu-wild-weave",
          type: "mechanic",
          placement: "support",
          mechanicName: "Wild Weave",
          command: "Stand beneath a rope of the other color.",
          see: "Kapikulu tethers to either a green or yellow hanging rope",
          detail:
            "Every rope matching the tethered color explodes. The tether—not the closest rope—chooses the danger color.",
          cues: ["sequence"],
          castActionIds: [28521, 28522, 28523],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "twinfinite", "icy-veins", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivdev/EXDSchema",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T13:19:02.000Z",
    },
    {
      id: "thonky",
      title: "Alzadaal's Legacy (Duty) - Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/alzadaals-legacy",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T13:19:02.000Z",
    },
    {
      id: "twinfinite",
      title: "FFXIV: Alzadaal's Legacy Dungeon Guide",
      url: "https://twinfinite.net/guides/ffxiv-alzadaals-legacy-dungeon-guide/",
      kind: "article",
      author: "Zhiqing Wan",
      retrievedAt: "2026-08-09T13:19:02.000Z",
    },
    {
      id: "icy-veins",
      title: "Alzadaal's Legacy Full Dungeon Guide",
      url: "https://www.icy-veins.com/ffxiv/alzadaals-legacy-full-dungeon-guide",
      kind: "article",
      author: "Lyra",
      retrievedAt: "2026-08-09T13:19:02.000Z",
    },
    {
      id: "game8-jp",
      title: "Alzadaal's Legacy Strategy Guide",
      url: "https://game8.jp/ff14/449322",
      kind: "article",
      author: "Game8",
      retrievedAt: "2026-08-09T13:19:02.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod Alzadaal's Legacy modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Endwalker/Dungeon/D09AlzadaalsLegacy",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T13:19:02.000Z",
    },
  ],
} as const satisfies EncounterGuide;
