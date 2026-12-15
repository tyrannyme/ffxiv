import type { EncounterGuide } from "../types";

/**
 * Covers the second Crystal Tower alliance raid. Target identities and the three published cast
 * actions are verified against current game data; mechanics are deliberately limited to reactions
 * that prevent a wipe, death, or encounter stall.
 */
export const SYRCUS_TOWER_GUIDE = {
  schemaVersion: 3,
  id: "syrcus-tower-en-generated-1",
  dutyId: "cfc:102",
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
      id: "scylla",
      order: 10,
      kind: "boss",
      name: "Scylla",
      bossNameId: 2809,
      watch: {
        objectiveIndex: 1,
        enterWhen: [{ type: "target", names: ["Scylla"], nameIds: [2809] }],
      },
      cards: [
        {
          id: "scylla-lightning-orbs",
          type: "lead",
          placement: "lead",
          mechanicName: "Lightning orbs",
          command: "Drag lightning orbs through a lightning pillar.",
          see: "A purple orb tethers to you",
          detail:
            "Each pillar needs three charges. Charged pillars unlock the alliance pads required for Daybreak; an unattended orb also detonates for heavy raid damage.",
          cues: ["sequence", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "thonky"],
          },
        },
        {
          id: "scylla-daybreak",
          type: "mechanic",
          placement: "support",
          mechanicName: "Daybreak",
          command: "Stack on your alliance's charged pad.",
          see: "Scylla begins casting Daybreak",
          detail:
            "At least four players on each alliance pad create the barriers. Without them, the raid is petrified and can wipe. This phase is often skipped at current Duty Finder damage.",
          cues: ["raidwide"],
          castActionIds: [2326],
          castBar: {
            abilityName: "Daybreak",
            sourceIds: ["game-data", "cgwiki", "gamer-escape"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "cgwiki", "gamer-escape"],
          },
        },
      ],
    },
    {
      id: "glasya-labolas",
      order: 20,
      kind: "boss",
      name: "Glasya Labolas",
      bossNameId: 2815,
      watch: {
        objectiveIndex: 3,
        enterWhen: [{ type: "target", names: ["Glasya Labolas"], nameIds: [2815] }],
      },
      cards: [
        {
          id: "glasya-clockwork-wrights",
          type: "lead",
          placement: "lead",
          mechanicName: "Clockwork Wrights",
          command: "Stand in a Wright's shaded circle; then kill it.",
          see: "Clockwork Wrights tether to Glasya Labolas",
          detail:
            "Intercepting the tether stuns you but makes the Wright vulnerable. Resolve them instead of letting the tethered adds continue feeding the boss; current groups commonly burn through this phase.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "gamefaqs"],
          },
        },
      ],
    },
    {
      id: "amon",
      order: 30,
      kind: "boss",
      name: "Amon",
      bossNameId: 2821,
      watch: {
        objectiveIndex: 5,
        enterWhen: [{ type: "target", names: ["Amon"], nameIds: [2821] }],
      },
      cards: [
        {
          id: "amon-curtain-call",
          type: "lead",
          placement: "lead",
          mechanicName: "Curtain Call",
          command: "Hide behind an outer ice block.",
          see: "Amon begins casting Curtain Call",
          detail:
            "Break line of sight using an ice block away from Amon's hitbox. A block under the boss does not protect you; no surviving blocks means an alliance wipe. The post-7.0 ice-block issue was hotfixed in 2024.",
          cues: ["raidwide"],
          castActionIds: [2441],
          castBar: {
            abilityName: "Curtain Call",
            sourceIds: ["game-data", "cgwiki", "gamer-escape", "thonky"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "cgwiki", "gamer-escape", "thonky"],
          },
        },
        {
          id: "amon-toad-ice",
          type: "mechanic",
          placement: "support",
          mechanicName: "Flame Toad",
          command: "Toad: do not melt the ice blocks.",
          see: "You become a Flame Toad while players are frozen",
          detail:
            "Use Flame Breath to free the earlier frozen players if needed, but preserve the large ice blocks for Curtain Call. Kill the snakes chasing toads before they reach them.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "thonky"],
          },
        },
      ],
    },
    {
      id: "xande",
      order: 40,
      kind: "boss",
      name: "Xande",
      bossNameId: 2824,
      watch: {
        objectiveIndex: 6,
        enterWhen: [{ type: "target", names: ["Xande"], nameIds: [2824] }],
      },
      cards: [
        {
          id: "xande-ancient-quaga",
          type: "lead",
          placement: "lead",
          mechanicName: "Ancient Quaga",
          command: "Stack, then stand in the new gravity field.",
          see: "Your party receives a stack marker",
          detail:
            "The resolved stacks leave the levitating fields needed for Ancient Quaga. Stay in one through the cast; players on the ground are hit by the lethal raidwide.",
          cues: ["stack", "raidwide"],
          castActionIds: [2361],
          castBar: {
            abilityName: "Ancient Quaga",
            sourceIds: ["game-data", "cgwiki", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "cgwiki", "thonky"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "xivapi",
      title: "XIVAPI: ContentFinderCondition 102",
      url: "https://v2.xivapi.com/api/sheet/ContentFinderCondition/102?fields=Name,ContentType,ItemLevelRequired,ClassJobLevelRequired,TerritoryType",
      kind: "game-data",
      revision: "ffxiv-datamining 76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV datamining: BNpcName and Action sheets",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Syrcus Tower",
      url: "https://ffxiv.consolegameswiki.com/wiki/Syrcus_Tower",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-escape",
      title: "Syrcus Tower",
      url: "https://ffxiv.gamerescape.com/wiki/Syrcus_Tower",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "Syrcus Tower - Alliance Raid Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/syrcus-tower-duty",
      kind: "article",
      revision: "2025-01-01",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamefaqs",
      title: "Syrcus Tower basic completion discussion",
      url: "https://gamefaqs.gamespot.com/boards/678050-final-fantasy-xiv-online-a-realm-reborn/69746364",
      kind: "community",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
