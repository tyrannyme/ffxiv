import type { EncounterGuide } from "../types";

/**
 * Covers The Tam–Tara Deepcroft (Hard), not the level-16 normal duty. Target identities come from
 * current English game data; mechanic priority is synthesized from current practitioner sources.
 */
export const THE_TAM_TARA_DEEPCROFT_HARD_GUIDE = {
  schemaVersion: 3,
  id: "the-tam-tara-deepcroft-hard-en-generated-1",
  dutyId: "cfc:24",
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
      id: "liavinne",
      order: 10,
      kind: "boss",
      name: "Liavinne",
      bossNameId: 2852,
      watch: {
        enterWhen: [{ type: "target", names: ["Liavinne"], nameIds: [2852] }],
      },
      cards: [
        {
          id: "liavinne-rotting-arrow",
          type: "lead",
          placement: "lead",
          mechanicName: "Zombie horde",
          command: "Kite the zombies; take the red arrow into them.",
          see: "Zombies chase a non-tank and a player gains a red arrow marker",
          detail:
            "Do not kill the zombies yourself. The marked player's AoE clears them; direct kills weaken the party with a stacking penalty. Stack near the boss between waves so the marked player can reach the horde quickly.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "eorzean-tavern"],
          },
        },
      ],
    },
    {
      id: "spare-body",
      order: 20,
      kind: "boss",
      name: "Spare Body",
      bossNameId: 2855,
      watch: {
        enterWhen: [{ type: "target", names: ["spare body"], nameIds: [2855] }],
      },
      cards: [
        {
          id: "spare-body-protect-paiyo",
          type: "lead",
          placement: "lead",
          mechanicName: "Protect Paiyo Reiyo",
          command: "Intercept small orbs; burn the two large ones.",
          see: "Purple orbs leave edge portals and drift toward Paiyo in the center",
          detail:
            "Run through Nameless Spirits to detonate them before they hit Paiyo. Kill the slower, larger Nameless Souls. Damage to Paiyo strengthens Spare Body, and his death wipes the party.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "eorzean-tavern"],
          },
        },
        {
          id: "spare-body-cloudcover",
          type: "mechanic",
          placement: "support",
          mechanicName: "Keep the center clear",
          command: "Tank at the edge; move ground puddles away from Paiyo.",
          see: "A large ground puddle targets the tank",
          detail:
            "The puddle inflicts Bleeding and can hit Paiyo. Keep the boss away from the orbs as well: contact with them gives it stacking damage up.",
          cues: ["poison"],
          roleNotes: {
            tank: "Face the frontal cleave away from the party while staying clear of incoming orbs.",
            healer: "Heal Paiyo if needed; his survival is the encounter's fail condition.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "eorzean-tavern"],
          },
        },
      ],
    },
    {
      id: "avere-bravearm",
      order: 30,
      kind: "boss",
      name: "Avere Bravearm",
      bossNameId: 2860,
      watch: {
        enterWhen: [{ type: "target", names: ["Avere Bravearm"], nameIds: [2860] }],
      },
      cards: [
        {
          id: "avere-grooms-to-be",
          type: "lead",
          placement: "lead",
          mechanicName: "Grooms-to-be",
          command: "Kill crawling Grooms-to-be before they reach center.",
          see: "Crawling adds leave the edge portals for Edda's center circle",
          detail:
            "Every Groom-to-be that reaches Edda lights a rune and increases the following Red Wedding's party damage. Stop boss damage for the add wave if necessary.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "eorzean-tavern", "ffxiv-info"],
          },
        },
        {
          id: "avere-portal-aoes",
          type: "mechanic",
          placement: "support",
          mechanicName: "Portal pressure",
          command: "Dodge the portal lines and circles; stay out of Edda's pool.",
          see: "Untargetable gargoyles appear outside the arena",
          detail:
            "Line and circle AoEs increasingly overlap while the Grooms-to-be spawn. Edda's central pool applies Bleeding, so use the space around it to find safe gaps.",
          cues: ["lane", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "gamer-escape", "ffxiv-info"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Tam-Tara Deepcroft (Hard)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Tam-Tara_Deepcroft_(Hard)",
      kind: "wiki",
      revision: "current page retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-escape",
      title: "The Tam-Tara Deepcroft (Hard)",
      url: "https://ffxiv.gamerescape.com/wiki/The_Tam-Tara_Deepcroft_(Hard)",
      kind: "wiki",
      revision: "current page retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "Tam-Tara Deepcroft (Hard) Dungeon Guide",
      url: "https://eorzeantavern.com/dungeons/a-realm-reborn/the-tam-tara-deepcroft-hard/",
      kind: "article",
      author: "Eorzean Tavern",
      revision: "published 2026-03; retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxiv-info",
      title: "The Tam-Tara Deepcroft (Hard) Dungeon",
      url: "https://www.ffxivinfo.com/dungeons/the-tam-tara-deepcroft-hard",
      kind: "article",
      author: "Xenor",
      revision: "current page retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxiv-game-data",
      title: "FFXIV data sheets: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "auto-duty",
      title: "AutoDuty territory 373 route",
      url: "https://github.com/erdelf/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/%28373%29%20The%20Tam%E2%80%93Tara%20Deepcroft%20%28Hard%29.json",
      kind: "code",
      author: "AutoDuty contributors",
      revision: "b0547001a582587ded977d08cb4c54fce7d42df7",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
