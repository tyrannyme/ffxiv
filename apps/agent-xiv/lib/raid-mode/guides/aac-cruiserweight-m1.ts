import type { EncounterGuide } from "../types";

/** Sparse reaction guide for AAC Cruiserweight M1 (normal), Dancing Green. */
export const AAC_CRUISERWEIGHT_M1_GUIDE = {
  schemaVersion: 3,
  id: "aac-cruiserweight-m1-en-generated-1",
  dutyId: "cfc:1019",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
  },
  sections: [
    {
      id: "dancing-green",
      order: 10,
      kind: "boss",
      name: "Dancing Green",
      bossNameId: 13778,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Dancing Green"],
            nameIds: [13778],
          },
        ],
      },
      cards: [
        {
          id: "disco-infernal-spotlights",
          type: "lead",
          placement: "lead",
          mechanicName: "Disco Infernal",
          command: "Stand in a spotlight when your timer expires.",
          see: "Moving spotlights and Burn Baby Burn timers appear",
          detail:
            "Track both expirations. Missing a spotlight causes heavy damage and a stun; move again after the first expiry, as the second spotlight can be elsewhere and later overlaps other hazards.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "eorzean-tavern"],
          },
        },
        {
          id: "snap-twist-count",
          type: "mechanic",
          placement: "support",
          mechanicName: "2-snap / 4-snap Twist",
          command: "Count the cleaves, then cross for the final hit.",
          see: "A rainbow-tile wave appears on one side",
          detail:
            "The numbered Twist cleaves that side twice or four times, then cleaves the opposite side. Stay safe through the repeats and move only for the final opposite-side hit.",
          cues: ["cleave", "sequence"],
          castBar: {
            abilityName: "2-snap Twist",
            alternateAbilityNames: ["4-snap Twist"],
            sourceIds: ["game-data", "icy-veins", "eorzean-tavern"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "icy-veins", "eorzean-tavern"],
          },
        },
        {
          id: "funky-floor-full-beat",
          type: "mechanic",
          placement: "support",
          mechanicName: "Funky Floor + Full Beat",
          command: "Stack on a safe tile, then keep dodging tiles.",
          see: "Checkerboard floor tiles glow and a stack marker appears",
          detail:
            "The glowing checkerboard alternates repeatedly. Full Beat resolves during the pattern, so take the stack on a safe tile and immediately adjust for the next tile set.",
          cues: ["stack", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "eorzean-tavern"],
          },
        },
        {
          id: "lets-dance-frogtourage",
          type: "mechanic",
          placement: "support",
          mechanicName: "Let's Dance!",
          command: "Follow the dancers' hand order for eight cleaves.",
          see: "Frogtourage dancers pose, then Dancing Green tethers to them",
          detail:
            "Each dancer's raised hand gives the direction of its coming half-room cleave. Read them in tether order and dodge each one; clean execution improves Grooviness and avoids the scaled follow-up damage.",
          cues: ["cleave", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "eorzean-tavern"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "icy-veins",
      title: "AAC Cruiserweight M1 Normal Raid Guide",
      url: "https://www.icy-veins.com/ffxiv/aac-cruiserweight-m1-normal-raid-guide",
      kind: "article",
      author: "Lyra",
      revision: "Updated 2025-03-27",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "M5N Dancing Green Raid Guide – Arcadion Cruiserweight",
      url: "https://eorzeantavern.com/m5n-dancing-green/",
      kind: "article",
      revision: "Accessed 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
