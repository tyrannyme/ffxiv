import type { EncounterGuide } from "../types";

export const ANAMNESIS_ANYDER_GUIDE = {
  schemaVersion: 3,
  id: "anamnesis-anyder-en-generated-3",
  dutyId: "cfc:714",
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
      id: "unknown",
      order: 10,
      kind: "boss",
      name: "Unknown",
      bossNameId: 9261,
      watch: {
        enterWhen: [{ type: "target", names: ["Unknown"], nameIds: [9261] }],
      },
      cards: [
        {
          id: "unknown-orb-roulette",
          type: "lead",
          placement: "lead",
          mechanicName: "Orb roulette",
          command: "Wait for the final stop, then leave the pointed sector.",
          see: "Orbs ring the arena as the center arrow spins and slips",
          detail:
            "The first apparent stop is a feint. Track the arrow through its extra slips, then stand beside the sector it finally points toward; that narrow sector is hit while the other orbs explode.",
          cues: ["sequence", "lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
      ],
    },
    {
      id: "kyklops",
      order: 20,
      kind: "boss",
      name: "Kyklops",
      bossNameId: 9263,
      watch: {
        enterWhen: [{ type: "target", names: ["Kyklops"], nameIds: [9263] }],
      },
      cards: [
        {
          id: "kyklops-terrible-tile-order",
          type: "lead",
          placement: "lead",
          mechanicName: "Terrible Hammer / Terrible Blade",
          command: "Remember first tiles; move to the second set immediately.",
          see: "Hammer and blade images mark alternating floor tiles",
          detail:
            "The image cast first detonates first. Start on the tiles marked by the other image, then rotate as soon as the first pattern resolves—getting launched can chain into the next blast.",
          cues: ["sequence", "lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "bossmod"],
          },
        },
      ],
    },
    {
      id: "rukshs-dheem",
      order: 30,
      kind: "boss",
      name: "Rukshs Dheem",
      bossNameId: 9264,
      watch: {
        enterWhen: [{ type: "target", names: ["Rukshs Dheem"], nameIds: [9264] }],
      },
      cards: [
        {
          id: "rukshs-dheem-ripples",
          type: "lead",
          placement: "lead",
          mechanicName: "Ripples",
          command: "Stand on an active vent; kill any harpooner that spawns.",
          see: "Water begins rippling from floor vents",
          detail:
            "Cover every rippling vent to prevent Queen's Harpooners. A spawned harpooner tethers to Rukshs Dheem and makes her invulnerable until it dies.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "bossmod"],
          },
        },
        {
          id: "rukshs-dheem-depth-grip-sides",
          type: "mechanic",
          placement: "support",
          mechanicName: "Depth Grip",
          command: "Use the first open end, then run to the other side.",
          see: "Hands rise from the side puddles in two groups",
          detail:
            "With the edge puddles, each side has one open end. Stand at the open end on the side whose hands appeared first, then cross to the other open end after its slam resolves.",
          cues: ["sequence", "lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "gamer-escape", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Anamnesis Anyder",
      url: "https://ffxiv.consolegameswiki.com/wiki/Anamnesis_Anyder",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-escape",
      title: "Anamnesis Anyder",
      url: "https://ffxiv.gamerescape.com/wiki/Anamnesis_Anyder",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "FFXIV Anamnesis Anyder Guide (Shadowbringers Dungeon)",
      url: "https://eorzeantavern.com/dungeons/shadowbringers/anamnesis-anyder/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod Anamnesis Anyder modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Shadowbringers/Dungeon/D10AnamnesisAnyder",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
