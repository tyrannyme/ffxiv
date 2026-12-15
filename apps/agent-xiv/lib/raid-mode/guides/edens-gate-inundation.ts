import type { EncounterGuide } from "../types";

/** Sparse reaction-first guide for E3N, not Eden's Gate: Inundation (Savage). */
export const EDENS_GATE_INUNDATION_GUIDE = {
  schemaVersion: 3,
  id: "edens-gate-inundation-en-generated-1",
  dutyId: "cfc:682",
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
      id: "leviathan",
      order: 10,
      kind: "boss",
      name: "Leviathan",
      watch: {
        enterWhen: [{ type: "target", names: ["Leviathan"] }],
      },
      cards: [
        {
          id: "undersea-quake-follow-glowing-heads",
          type: "lead",
          placement: "lead",
          mechanicName: "Undersea Quake",
          command: "Stand on the floor the glowing heads will not break.",
          see: "Leviathan's heads glow before the platform is destroyed",
          detail:
            "Side heads lit means center is safe; the middle head lit means use either side. The destroyed floor kills immediately, so move before the break.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game8", "consolegameswiki", "cavendish"],
          },
        },
        {
          id: "tidal-wave-use-spout",
          type: "mechanic",
          placement: "support",
          mechanicName: "Tidal Wave",
          command: "Move close to the water spout for the knockback.",
          see: "A huge water spout forms beyond an arena edge",
          detail:
            "The spout's push is lethal if it sends you over an edge. Knockback immunity is an alternative when available.",
          cues: ["knockback"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game8", "eorzean-tavern", "cavendish"],
          },
        },
        {
          id: "temporary-current-opposite-tilt",
          type: "mechanic",
          placement: "support",
          mechanicName: "Temporary Current",
          command: "Run to the side opposite Leviathan's tilted blast.",
          see: "Leviathan tilts and lines up a diagonal blast",
          detail:
            "The blast can wash you off. When the middle is broken later, stay on your side and be ready to cross it again for the second blast.",
          cues: ["lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game8", "consolegameswiki", "eorzean-tavern"],
          },
        },
        {
          id: "maelstrom-portals-and-puddles",
          type: "mechanic",
          placement: "support",
          mechanicName: "Maelstrom",
          command: "Avoid puddles and clear each portal's dive line.",
          see: "Growing water puddles and a large blue portal outside the arena",
          detail:
            "Leviathan charges through the portal line while the puddles expand. Move through the open space, then read the next portal.",
          cues: ["lane", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game8", "consolegameswiki", "eorzean-tavern"],
          },
        },
        {
          id: "rip-current-aim-away",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Rip Current",
          command: "Aim the tank line away from the party; mitigate it.",
          see: "Leviathan tethers to the main tank",
          detail:
            "The tethered tank receives a heavy line tankbuster. Everyone else stays clear of its path.",
          cues: ["tankbuster", "cleave"],
          roleNotes: {
            tank: "Keep the line pointed away; use mitigation.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game8", "consolegameswiki", "eorzean-tavern"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game8",
      title: "E3 Raid Guide (Normal)",
      url: "https://game8.co/games/Final-Fantasy-XIV/archives/468582",
      kind: "article",
      author: "Game8 Walkthrough Team",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "consolegameswiki",
      title: "Eden's Gate: Inundation",
      url: "https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Gate%3A_Inundation",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "E3N – Leviathan (Eden's Gate: Inundation)",
      url: "https://eorzeantavern.com/e3n-leviathan/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cavendish",
      title: "Eden – Normal",
      url: "https://cavendishquests.wordpress.com/instances/raids/eden-normal/",
      kind: "community",
      author: "Cavendish Quests",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: CFC 682 and Action sheet",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
