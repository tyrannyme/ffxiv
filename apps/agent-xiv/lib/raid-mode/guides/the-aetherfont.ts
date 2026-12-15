import type { EncounterGuide } from "../types";

/**
 * Encounter identity and action IDs are verified against current game data and BossMod; visible
 * priority is synthesized from current guides.
 */
export const THE_AETHERFONT_GUIDE = {
  schemaVersion: 3,
  id: "the-aetherfont-en-generated-1",
  dutyId: "cfc:822",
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
      id: "lyngbakr",
      order: 10,
      kind: "boss",
      name: "Lyngbakr",
      bossNameId: 12336,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Lyngbakr"],
            nameIds: [12336],
          },
        ],
      },
      cards: [
        {
          id: "lyngbakr-crystal-order",
          type: "lead",
          placement: "lead",
          mechanicName: "Body Slam → Upsweep",
          command: "Dodge small crystals, then use their cleared ground",
          see: "Body Slam leaves both short and tall ice crystals",
          detail:
            "Upsweep detonates the short crystals first. Once they clear, move into their safe ground before the taller crystals explode.",
          cues: ["sequence", "raidwide"],
          castActionIds: [33335, 33338],
          castBar: {
            abilityName: "Body Slam",
            followupAbilityNames: ["Upsweep"],
            sourceIds: ["icy-veins", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "thonky", "bossmod"],
          },
        },
        {
          id: "lyngbakr-floodstide",
          type: "mechanic",
          placement: "support",
          mechanicName: "Floodstide → Tidalspout",
          command: "Spread your circles, then stack on the marked player",
          see: "Floodstide marks every player, followed by a stack marker",
          detail:
            "Do not overlap the initial personal circles; group on the later Tidalspout target.",
          cues: ["spread", "stack"],
          castActionIds: [33341, 33343],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "thonky", "bossmod"],
          },
        },
      ],
    },
    {
      id: "arkas",
      order: 20,
      kind: "boss",
      name: "Arkas",
      bossNameId: 12337,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Arkas"],
            nameIds: [12337],
          },
        ],
      },
      cards: [
        {
          id: "arkas-lightning-leap",
          type: "lead",
          placement: "lead",
          mechanicName: "Lightning Leap / Rampage",
          command: "Wait for each blast, then move between lightning paths",
          see: "Arkas jumps to marked circles and leaves lightning trails",
          detail:
            "The landing circles resolve before their trails expand. Lightning Rampage repeats this pattern several times, so take each newly open gap.",
          cues: ["lane", "sequence"],
          castActionIds: [33358, 33359, 34318, 34321],
          castBar: {
            abilityName: "Lightning Leap",
            alternateAbilityNames: ["Lightning Rampage"],
            sourceIds: ["icy-veins", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "thonky", "bossmod"],
          },
        },
        {
          id: "arkas-lightning-claw",
          type: "mechanic",
          placement: "support",
          mechanicName: "Lightning Claw",
          command: "Stack on the marked player, then leave the impact circle",
          see: "A stack marker appears on one player",
          detail:
            "The stack impact electrifies its location; move clear before its delayed circle explodes.",
          cues: ["stack", "sequence"],
          castActionIds: [34712],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "cgwiki", "bossmod"],
          },
        },
      ],
    },
    {
      id: "octomammoth",
      order: 30,
      kind: "boss",
      name: "Octomammoth",
      bossNameId: 12334,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Octomammoth"],
            nameIds: [12334],
          },
        ],
      },
      cards: [
        {
          id: "octomammoth-octostroke",
          type: "lead",
          placement: "lead",
          mechanicName: "Octostroke",
          command: "Take the platform with no facing tentacles",
          see: "Tentacles appear in front of and behind the platforms",
          detail:
            "Tentacles first cleave their platforms, then use repeated Wallop lines. Stay on the platform without tentacles facing it.",
          cues: ["cleave", "lane"],
          castActionIds: [33347, 33346],
          castBar: {
            abilityName: "Octostroke",
            sourceIds: ["icy-veins", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "thonky", "bossmod"],
          },
        },
        {
          id: "octomammoth-breathstroke",
          type: "mechanic",
          placement: "support",
          mechanicName: "Breathstroke",
          command: "Use the rear platform's tiny tentacle-free edge",
          see: "Breathstroke combines tentacles with a frontal breath",
          detail:
            "Choose the platform behind the boss with only one tentacle facing it, then stand on that platform's opposite edge.",
          cues: ["cleave", "sequence"],
          castActionIds: [34551],
          castBar: {
            abilityName: "Breathstroke",
            sourceIds: ["icy-veins", "pcgamesn"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "pcgamesn", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "icy-veins",
      title: "The Aetherfont Full Dungeon Guide",
      url: "https://www.icy-veins.com/ffxiv/the-aetherfont-full-dungeon-guide",
      kind: "article",
      author: "Lyra",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Aetherfont — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-aetherfont",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Aetherfont",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Aetherfont",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pcgamesn",
      title: "FFXIV The Aetherfont Dungeon — boss mechanics and rewards explained",
      url: "https://www.pcgamesn.com/final-fantasy-xiv-a-realm-reborn/the-aetherfont",
      kind: "article",
      author: "Paulo Kawanishi",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Aetherfont modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Endwalker/Dungeon/D12Aetherfont",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
