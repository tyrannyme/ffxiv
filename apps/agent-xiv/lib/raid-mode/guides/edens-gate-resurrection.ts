import type { EncounterGuide } from "../types";

/**
 * Covers normal-mode Eden's Gate: Resurrection (E1N). The visible, high-consequence reactions are
 * intentionally sparse pending live review.
 */
export const EDENS_GATE_RESURRECTION_GUIDE = {
  schemaVersion: 3,
  id: "edens-gate-resurrection-en-generated-1",
  dutyId: "cfc:653",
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
      id: "eden-prime",
      order: 10,
      kind: "boss",
      name: "Eden Prime",
      bossNameId: 8345,
      watch: {
        enterWhen: [{ type: "target", names: ["Eden Prime"], nameIds: [8345] }],
      },
      cards: [
        {
          id: "pure-light-behind",
          type: "lead",
          placement: "lead",
          mechanicName: "Pure Light",
          command: "Run behind Eden; do not touch the arena edge.",
          see: "Eden teleports to a corner and begins a long cast",
          detail:
            "The attack covers the arena in front of Eden and is usually fatal. Go behind the boss as it reaches the corner, but leave room from the lethal boundary.",
          cues: ["cleave"],
          castActionIds: [15779],
          castBar: {
            abilityName: "Pure Light",
            sourceIds: ["cgwiki", "eorzean-tavern", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "lodestone", "game-data"],
          },
        },
        {
          id: "vice-virtue-puddles",
          type: "mechanic",
          placement: "support",
          mechanicName: "Vice & Virtue",
          command: "Spread marked AoEs near the edge, then avoid the puddles.",
          see: "Four players receive dark-blue circular AoE markers",
          detail:
            "Keep the blasts off the group and their lingering puddles out of the middle. Do not step onto the outer boundary while placing them.",
          cues: ["spread", "poison"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "lodestone"],
          },
        },
        {
          id: "delta-attack-corners",
          type: "mechanic",
          placement: "support",
          mechanicName: "Delta Attack",
          command: "Take a corner and spread from the party.",
          see: "A center cross and a circle around Eden appear with player AoEs",
          detail:
            "The cross and Eden's point-blank AoE leave the corners safe. Use the available corner space so personal AoEs do not overlap, staying clear of the lethal edge.",
          cues: ["lane", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "tamaki"],
          },
        },
        {
          id: "guardians-of-paradise",
          type: "mechanic",
          placement: "support",
          mechanicName: "Guardians of Paradise",
          command: "Move away from the proximity circles; kill the adds promptly.",
          see: "Two proximity markers appear, followed by two Guardians",
          detail:
            "The circles resolve before the adds arrive. Tanks pick up the Guardians and keep them off the party; finish them before their raidwide pressure overwhelms the group.",
          cues: ["proximity", "adds"],
          roleNotes: {
            tank: "Pick up the Guardians and face them away from the party.",
            healer: "Expect repeated raid damage while both Guardians live.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["eorzean-tavern", "twinfinite", "lodestone"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Eden's Gate: Resurrection",
      url: "https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Gate%3A_Resurrection",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "E1N Eden Prime Raid Guide – Eden's Gate Resurrection",
      url: "https://eorzeantavern.com/e1n-eden-prime/",
      kind: "article",
      author: "Eorzean Tavern",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "lodestone",
      title: "Condensed Raid Guides VIII: YoRHa + Eden",
      url: "https://na.finalfantasyxiv.com/lodestone/character/1039312/blog/4293081/",
      kind: "community",
      author: "Tiercel Noire",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "tamaki",
      title: "Eden's Gate: Resurrection Normal strategy guide",
      url: "https://tamaki-game.com/ff14-eden-resurrection1",
      kind: "article",
      author: "Tamaki Game",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "twinfinite",
      title: "FFXIV Shadowbringers: Eden's Gate Resurrection Boss Guide (E1)",
      url: "https://twinfinite.net/guides/ffxiv-edens-gate-resurrection-boss-guide-e1/",
      kind: "article",
      author: "Ed McGlone",
      revision: "2019-07-17",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, TerritoryType, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
