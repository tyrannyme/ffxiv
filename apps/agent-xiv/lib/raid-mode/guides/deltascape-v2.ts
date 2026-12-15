import type { EncounterGuide } from "../types";

/**
 * Covers normal-mode Deltascape V2.0. The fight's two elevation states are the useful reaction
 * model; no persistent targetable phase actor has been verified.
 */
export const DELTASCAPE_V2_GUIDE = {
  schemaVersion: 3,
  id: "deltascape-v2-en-generated-1",
  dutyId: "cfc:253",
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
      id: "catastrophe",
      order: 10,
      kind: "boss",
      name: "Catastrophe",
      bossNameId: 5631,
      watch: {
        enterWhen: [{ type: "target", names: ["Catastrophe"], nameIds: [5631] }],
      },
      cards: [
        {
          id: "antilight-levels",
          type: "lead",
          placement: "lead",
          mechanicName: "Antilight",
          command: "Match your elevation to the safe gap.",
          see: "Black and white Petrospheres fill different parts of the arena",
          detail:
            "Black Petrospheres explode on the ground; white Potent Petrospheres explode in the air. Use Anti-gravity Gimbal only when the clear route is above, and remember that 100 Gs is the normal way back down. When both colors leave only the center clear, stay on the ground there.",
          cues: ["sequence"],
          castActionIds: [9057],
          castBar: {
            abilityName: "Antilight",
            sourceIds: ["ffxiv-pocket", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["ffxiv-pocket", "gamerevolution", "game-data"],
          },
        },
        {
          id: "maniacal-probe-epicenter",
          type: "mechanic",
          placement: "support",
          mechanicName: "Maniacal Probe → Epicenter",
          command: "Go to a tentacle without an eye.",
          see: "Four Fleshy Members spawn; eye markers disappear from some",
          detail:
            "The members still marked with eyes will hit with Epicenter. Read the final eye markers, then use an unmarked member as the safe spot; later repetitions leave fewer safe members.",
          cues: ["sequence"],
          castActionIds: [9050, 9047],
          castBar: {
            abilityName: "Maniacal Probe",
            followupAbilityNames: ["Epicenter"],
            sourceIds: ["ffxiv-pocket", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["ffxiv-pocket", "gamerevolution", "game-data"],
          },
        },
        {
          id: "earthquake-levitate",
          type: "mechanic",
          placement: "support",
          mechanicName: "Earthquake",
          command: "Levitate before the quake resolves.",
          see: "Catastrophe begins casting Earthquake while you are grounded",
          detail:
            "Earthquake damages grounded players and applies stacking Vulnerability Up. In the Antilight sequence with white orbs above, wait for those upper-level explosions before lifting off for Earthquake.",
          cues: ["raidwide"],
          castActionIds: [9076],
          castBar: {
            abilityName: "Earthquake",
            sourceIds: ["ffxiv-pocket", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["ffxiv-pocket", "game-data"],
          },
        },
        {
          id: "gravitational-explosion-elevation",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Gravitational Explosion",
          command: "Stack with the marker on its elevation.",
          see: "An orange stack marker appears on a grounded or levitating player",
          detail:
            "Only players on the marked player's elevation share the damage. Use Anti-gravity Gimbal promptly if the marker is above; do not strand the stack across the two levels.",
          cues: ["stack"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["ffxiv-pocket", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "gamerescape",
      title: "Deltascape V2.0",
      url: "https://ffxiv.gamerescape.com/wiki/Deltascape_V2.0",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxiv-pocket",
      title: "Omega: Deltascape V2.0 (Normal)",
      url: "https://ffxiv.guide/sb/o2",
      kind: "article",
      author: "FFXIV Pocket Guide",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamerevolution",
      title: "A Quick Guide to Omega: Deltascape v2.0 in FFXIV: Stormblood",
      url: "https://www.gamerevolution.com/guides/339471-quick-guide-omega-deltascape-v2-0-ffxiv-stormblood-catastrophe",
      kind: "article",
      author: "Jonathan Leack",
      revision: "2017-07-05",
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
