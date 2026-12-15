import type { EncounterGuide } from "../types";

export const DOHN_MHEG_GUIDE = {
  schemaVersion: 3,
  id: "dohn-mheg-en-generated-3",
  dutyId: "cfc:649",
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
      id: "fuath-pulls",
      order: 1,
      kind: "trash",
      name: "Fuath pulls",
      cards: [
        {
          id: "water-wheel-interrupt",
          type: "duty-note",
          placement: "lead",
          when: "A Dohnfast Fuath tethers an ally and casts Watering Wheel",
          severity: "wipe-risk",
          command: "Interrupt Watering Wheel before the tethered mob powers up.",
          see: "A Fuath tethering another enemy with a long red cast bar",
          detail:
            "Use Interject or Head Graze, not a stun. Letting the cast finish gives the tethered enemy Damage Up and makes the pull much more dangerous.",
          cues: ["adds", "tankbuster"],
          roleNotes: {
            tank: "Use Interject as the Fuath begins Watering Wheel.",
            ranged: "Physical ranged can use Head Graze if the tank misses it.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "community"],
          },
        },
      ],
    },
    {
      id: "aenc-thon-lingering-gaze",
      order: 10,
      kind: "boss",
      name: "Aenc Thon, Lord of the Lingering Gaze",
      bossNameId: 8141,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Aenc Thon, Lord of the Lingering Gaze"],
            nameIds: [8141],
          },
        ],
      },
      cards: [
        {
          id: "landsblood-geysers",
          type: "lead",
          placement: "lead",
          mechanicName: "Landsblood",
          command: "Step out of each darkening water circle.",
          see: "Blue water circles that grow more opaque after Landsblood",
          detail:
            "The circles detonate in sequence during ongoing party damage. Reposition as each marker darkens; being hit deals damage and stuns.",
          cues: ["sequence", "raidwide"],
          castActionIds: [7822, 8800],
          castBar: {
            abilityName: "Landsblood",
            sourceIds: ["cgwiki", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "bossmod"],
          },
        },
      ],
    },
    {
      id: "griaule",
      order: 20,
      kind: "boss",
      name: "Griaule",
      bossNameId: 8143,
      watch: {
        enterWhen: [{ type: "target", names: ["Griaule"], nameIds: [8143] }],
      },
      cards: [
        {
          id: "fodder-intercept-tethers",
          type: "lead",
          placement: "lead",
          mechanicName: "Fodder",
          command: "Stand in the sapling tethers before they reach Griaule.",
          see: "Painted Saplings tethering toward Griaule after Fodder",
          detail:
            "Each tether needs a player to intercept it. A tether left on Griaule gives him Growing; intercepting prevents that but can bind the player, so resolve it before other attacks force movement.",
          cues: ["adds", "sequence"],
          castActionIds: [8897, 8899],
          castBar: {
            abilityName: "Fodder",
            sourceIds: ["cgwiki", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "bossmod"],
          },
        },
      ],
    },
    {
      id: "aenc-thon-lengthsome-gait",
      order: 30,
      kind: "boss",
      name: "Aenc Thon, Lord of the Lengthsome Gait",
      bossNameId: 8146,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Aenc Thon, Lord of the Lengthsome Gait"],
            nameIds: [8146],
          },
        ],
      },
      cards: [
        {
          id: "funambulists-fantasia-tightrope",
          type: "lead",
          placement: "lead",
          mechanicName: "Funambulist's Fantasia",
          command: "Follow the narrow path across the gap.",
          see: "The boss moves back, knocks you to the entrance, and opens a chasm",
          detail:
            "The winding path is the only crossing. Falling sends you back to the start and stuns you with Fool's Tumble, so walk it carefully before re-engaging.",
          cues: ["sequence", "knockback"],
          castActionIds: [13498, 13519],
          castBar: {
            abilityName: "Funambulist's Fantasia",
            sourceIds: ["cgwiki", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "bossmod"],
          },
        },
        {
          id: "imp-choir-gaze",
          type: "mechanic",
          placement: "support",
          mechanicName: "Imp Choir",
          command: "Turn away before Imp Choir finishes.",
          see: "Aenc Thon begins casting Imp Choir",
          detail: "Looking at the cast turns you into an Imp for six seconds.",
          cues: ["cleave"],
          castActionIds: [13552],
          castBar: {
            abilityName: "Imp Choir",
            sourceIds: ["cgwiki", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "bossmod"],
          },
        },
        {
          id: "toad-choir-cone",
          type: "mechanic",
          placement: "support",
          mechanicName: "Toad Choir",
          command: "Get out of his front before Toad Choir finishes.",
          see: "Aenc Thon turns toward a player and casts Toad Choir",
          detail:
            "This wide frontal cone has no ground telegraph. Anyone hit is turned into a Toad for six seconds.",
          cues: ["cleave"],
          castActionIds: [13551],
          castBar: {
            abilityName: "Toad Choir",
            sourceIds: ["cgwiki", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Dohn Mheg",
      url: "https://ffxiv.consolegameswiki.com/wiki/Dohn_Mheg",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Dohn Mheg encounter modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Shadowbringers/Dungeon/D02DohnMheg",
      kind: "code",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "community",
      title: "PSA to tanks and Head Graze capable melee in 73 dungeon",
      url: "https://www.reddit.com/r/ffxiv/comments/cfm34d/spoiler_psa_to_tanks_and_head_graze_capable_melee/",
      kind: "community",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
