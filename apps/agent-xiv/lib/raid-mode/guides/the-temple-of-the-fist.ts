import type { EncounterGuide } from "../types";

/**
 * Target identities and action names are pinned to local game data; sparse reaction advice is
 * corroborated by current practitioner references. Objective indexes and arena orientation are
 * withheld pending live verification.
 */
export const THE_TEMPLE_OF_THE_FIST_GUIDE = {
  schemaVersion: 3,
  id: "the-temple-of-the-fist-en-generated-1",
  dutyId: "cfc:236",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T12:00:00.000Z",
  tracking: {
    mode: "sequence",
  },
  sections: [
    {
      id: "coeurl-sruti-and-smriti",
      order: 10,
      kind: "boss",
      name: "Coeurl Sruti & Coeurl Smriti",
      bossNameId: 6119,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["coeurl sruti", "coeurl smriti"],
            nameIds: [6119, 6120],
          },
        ],
      },
      cards: [
        {
          id: "coeurls-telegraphs",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Coeurl attacks",
          command: "Dodge the cone and circle telegraphs.",
          see: "Sruti and then Smriti use their marked attacks",
          detail:
            "Sruti adds Smriti during the encounter. Keep moving for the ordinary marked attacks; no higher-confidence, unique reaction cleared the sparse-guide threshold.",
          cues: ["cleave"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["console-games-wiki", "pocket-guide"],
          },
        },
      ],
    },
    {
      id: "arbuda",
      order: 20,
      kind: "boss",
      name: "Arbuda",
      bossNameId: 6118,
      watch: {
        enterWhen: [{ type: "target", names: ["Arbuda"], nameIds: [6118] }],
      },
      cards: [
        {
          id: "arbuda-port-and-star-fore-and-aft",
          type: "lead",
          placement: "lead",
          mechanicName: "Port and Star / Fore and Aft",
          command: "Face/behind for Port; flank for Fore.",
          see: "Arbuda casts Port and Star or Fore and Aft",
          detail:
            "Port and Star strikes Arbuda's sides; Fore and Aft strikes its front and rear. Both knock back and apply Vulnerability Up when hit.",
          cues: ["cleave", "knockback"],
          castActionIds: [8156, 8155],
          castBar: {
            abilityName: "Port and Star",
            alternateAbilityNames: ["Fore and Aft"],
            sourceIds: ["game-data", "console-games-wiki", "pocket-guide"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "console-games-wiki", "pocket-guide"],
          },
        },
        {
          id: "arbuda-hellseal",
          type: "mechanic",
          placement: "support",
          mechanicName: "Hellseal",
          command: "Match your sun or moon marker to its floor tile.",
          see: "Arbuda casts Hellseal and a sun or moon marker appears",
          detail:
            "Move to the matching glowing floor symbol before the hit. A mismatch deals damage and applies Vulnerability Up.",
          cues: ["spread"],
          castActionIds: [8161],
          castBar: {
            abilityName: "Hellseal",
            sourceIds: ["game-data", "console-games-wiki", "pocket-guide"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "console-games-wiki", "pocket-guide"],
          },
        },
      ],
    },
    {
      id: "ivon-coeurlfist",
      order: 30,
      kind: "boss",
      name: "Ivon Coeurlfist",
      bossNameId: 6117,
      watch: {
        enterWhen: [{ type: "target", names: ["Ivon Coeurlfist"], nameIds: [6117] }],
      },
      cards: [
        {
          id: "ivon-furious-fists",
          type: "lead",
          placement: "lead",
          mechanicName: "Furious Fists",
          command: "Collect the tethered chakra orbs before the hit.",
          see: "Ivon casts Furious Fists; glowing orbs tether to him",
          detail:
            "Each orb left for Ivon heals and strengthens the attack. Collecting one hurts briefly but grants Damage Up; the finishing Impact is much stronger after the repeated punches.",
          cues: ["raidwide", "sequence"],
          castActionIds: [8175],
          castBar: {
            abilityName: "Furious Fists",
            sourceIds: ["game-data", "console-games-wiki", "pocket-guide"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "console-games-wiki", "pocket-guide"],
          },
        },
        {
          id: "ivon-rhalgrs-piece-rose",
          type: "mechanic",
          placement: "support",
          mechanicName: "Rhalgr's Piece → the Rose of Destruction",
          command: "Run to a corner, then stack on the marked player.",
          see: "Ivon casts Rhalgr's Piece from the arena center",
          detail:
            "Rhalgr's Piece is a center proximity hit. The Rose of Destruction follows with a party stack marker, so regroup after reaching the far edge.",
          cues: ["proximity", "stack"],
          castActionIds: [8173, 8174],
          castBar: {
            abilityName: "Rhalgr's Piece",
            followupAbilityNames: ["the Rose of Destruction"],
            sourceIds: ["game-data", "console-games-wiki", "pocket-guide"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "console-games-wiki", "pocket-guide"],
          },
        },
        {
          id: "ivon-touch-of-slaughter",
          type: "mechanic",
          placement: "support",
          mechanicName: "Touch of Slaughter",
          command: "Heal the green-marked player immediately.",
          see: "A green marker appears over one player",
          detail:
            "Ivon leaps to that player and leaves them at single-digit HP. The target should avoid follow-up damage while the healer restores them.",
          cues: ["tankbuster"],
          roleNotes: {
            healer: "Prioritize the marked player before overlapping mechanics resolve.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "pocket-guide"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T12:00:00.000Z",
    },
    {
      id: "console-games-wiki",
      title: "The Temple of the Fist",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Temple_of_the_Fist",
      kind: "wiki",
      retrievedAt: "2026-08-09T12:00:00.000Z",
    },
    {
      id: "pocket-guide",
      title: "Temple of the Fist (Normal)",
      url: "https://ffxiv.guide/sb/temple-of-the-fist",
      kind: "community",
      retrievedAt: "2026-08-09T12:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
