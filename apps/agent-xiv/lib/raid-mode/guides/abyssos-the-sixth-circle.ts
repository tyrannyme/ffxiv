import type { EncounterGuide } from "../types";

/**
 * Covers P6N (normal mode). The single Hegemone surface is deliberately sparse: the grid, facing
 * lock, and post-swap position are its costly tells.
 */
export const ABYSSOS_THE_SIXTH_CIRCLE_GUIDE = {
  schemaVersion: 3,
  id: "abyssos-the-sixth-circle-en-generated-1",
  dutyId: "cfc:880",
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
      id: "hegemone",
      order: 10,
      kind: "boss",
      name: "Hegemone",
      bossNameId: 11381,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Hegemone"],
            nameIds: [11381],
          },
        ],
      },
      cards: [
        {
          id: "aetheric-polyominoid-safe-tile",
          type: "lead",
          placement: "lead",
          mechanicName: "Aetheric Polyominoid",
          command: "Step onto a tile that is not pulsing.",
          see: "Four spikes land at the corners of the arena grid",
          detail:
            "Each spike marks its touching tiles as dangerous. Read the lit floor tiles before resolving any accompanying mechanic; the purple border is lethal.",
          cues: ["lane"],
          castBar: {
            abilityName: "Aetheric Polyominoid",
            sourceIds: ["cgwiki", "icy-veins", "game-data"],
          },
          castActionIds: [30803],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "game-data"],
          },
        },
        {
          id: "transmission-face-out",
          type: "mechanic",
          placement: "support",
          mechanicName: "Transmission",
          command: "Face the edge before your parasite timer ends.",
          see: "A green tether attaches a parasite and a countdown appears",
          detail:
            "The timer freezes you, then fires your wide cone in your current facing. Keep the cone off the party while still standing on the safe grid tile.",
          cues: ["cleave", "sequence"],
          castBar: {
            abilityName: "Transmission",
            sourceIds: ["cgwiki", "icy-veins", "game-data"],
          },
          castActionIds: [30799],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "game-data"],
          },
        },
        {
          id: "strophe-ixou-rotate",
          type: "mechanic",
          placement: "support",
          mechanicName: "Strophe Ixou",
          command: "Rotate around Hegemone with the arrows.",
          see: "Front-and-back cones begin turning in the shown direction",
          detail:
            "The cones keep rotating through a full turn. Move with the safe gap instead of crossing through a cone; account for any active floor tiles first.",
          cues: ["cleave", "sequence"],
          castBar: {
            abilityName: "Strophe Ixou",
            sourceIds: ["cgwiki", "icy-veins", "game-data"],
          },
          castActionIds: [31249, 31250],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "game-data"],
          },
        },
        {
          id: "aetherial-exchange-post-swap",
          type: "mechanic",
          placement: "support",
          mechanicName: "Aetherial Exchange",
          command: "Stand on the tile safe after the tethered spikes swap.",
          see: "Paired Polyominoid Sigma spikes tether to each other",
          detail:
            "The spikes exchange positions just before Polyominoid Sigma resolves, changing the safe tiles. Plan from their destinations, not from the tiles safe at spawn.",
          cues: ["lane", "sequence"],
          castBar: {
            abilityName: "Aetherial Exchange",
            followupAbilityNames: ["Polyominoid Sigma"],
            sourceIds: ["cgwiki", "icy-veins", "game-data"],
          },
          castActionIds: [30797, 30806],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "game-data"],
          },
        },
        {
          id: "synergy-tanks-clear-party",
          type: "mechanic",
          placement: "support",
          mechanicName: "Synergy",
          command: "Tanks: separate the busters from everyone else.",
          see: "Both tanks are targeted for Synergy",
          detail:
            "Each hit is a small lethal-to-others AoE and leaves a bleed on its tank. Use mitigation and leave clear space around both targets.",
          cues: ["tankbuster", "spread"],
          castBar: {
            abilityName: "Synergy",
            sourceIds: ["cgwiki", "icy-veins", "game-data"],
          },
          castActionIds: [30811],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "ffxiv-datamining: CFC 880, BNpcName 11381, and Hegemone actions",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Abyssos: The Sixth Circle",
      url: "https://ffxiv.consolegameswiki.com/wiki/Abyssos:_The_Sixth_Circle",
      kind: "wiki",
      revision: "oldid 1434851",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "The Sixth Circle Normal Raid Guide",
      url: "https://www.icy-veins.com/ffxiv/the-sixth-circle-normal-raid-guide",
      kind: "article",
      author: "Lyra",
      revision: "2022-08-24",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
