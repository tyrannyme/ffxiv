import type { EncounterGuide } from "../types";

/**
 * Identity and objective order are current game-data backed; live target and objective advancement
 * still require confirmation.
 */
export const SASTASHA_HARD_GUIDE = {
  schemaVersion: 3,
  id: "sastasha-hard-en-generated-1",
  dutyId: "cfc:28",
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
      id: "karlabos",
      order: 10,
      kind: "boss",
      name: "Karlabos",
      bossNameId: 3014,
      watch: {
        objectiveIndex: 0,
        enterWhen: [{ type: "target", names: ["Karlabos"], nameIds: [3014] }],
      },
      cards: [
        {
          id: "karlabos-cleanse-slime",
          type: "lead",
          placement: "lead",
          mechanicName: "Slime and Tail Screw",
          command: "Cleanse Slime before Tail Screw.",
          see: "Aqua Balls leave the Slime damage-over-time debuff",
          detail:
            "Tail Screw leaves its target at critical health. A player still carrying Slime can die before they can be healed; the healer should remove Slime immediately, starting with themself if needed.",
          cues: ["poison"],
          roleNotes: {
            healer: "Esuna Slime immediately; keep the tank healthy for Prey.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "esuna-guide"],
          },
        },
      ],
    },
    {
      id: "captain-madison",
      order: 20,
      kind: "boss",
      name: "Captain Madison",
      bossNameId: 3015,
      watch: {
        objectiveIndex: 2,
        enterWhen: [{ type: "target", names: ["Captain Madison"], nameIds: [3015] }],
      },
      cards: [
        {
          id: "madison-line-of-fire",
          type: "lead",
          placement: "lead",
          mechanicName: "In the Line of Fire",
          command: "Burn Madison until the gunfire stops.",
          see: "Madison marks a player and repeatedly fires his gun",
          detail:
            "His damage rises while he keeps firing, and crowd control does not stop it. Switch to Madison even if adds are up; resume add control after the gunfire ends.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo"],
          },
        },
        {
          id: "madison-guards",
          type: "mechanic",
          placement: "support",
          mechanicName: "Captain's Guard adds",
          command: "Gather and AoE the weak Guards promptly.",
          see: "Captain's Guards join the fight in repeated sets",
          detail:
            "They become dangerous when allowed to accumulate. The final add set remains after Madison flees, so use party AoE and Limit Break if the pack overwhelms the group.",
          cues: ["adds"],
          roleNotes: {
            tank: "Keep the Guard packs together for party AoE.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo"],
          },
        },
      ],
    },
    {
      id: "kraken",
      order: 30,
      kind: "boss",
      name: "Kraken",
      bossNameId: 2904,
      watch: {
        objectiveIndex: 4,
        enterWhen: [{ type: "target", names: ["Kraken"], nameIds: [2904] }],
      },
      cards: [
        {
          id: "kraken-arms-before-tentacles",
          type: "lead",
          placement: "lead",
          mechanicName: "Arms and tentacles",
          command: "Kill Kraken's Arms · ignore Tentacles.",
          see: "Kraken's Arms and Tentacles rise around the Kraken",
          detail:
            "Keep damage on the Kraken whenever arms are absent. Arms that live too long use World's End on a player and nearby allies; tentacles continually return and are low priority.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo"],
          },
        },
        {
          id: "kraken-ink-jet",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ink Jet",
          command: "Step out of Ink Jet; cleanse Blind if hit.",
          see: "The Kraken covers a wide area in black ink",
          detail:
            "Tentacles can throw a player into the ink. Blind reduces accuracy, so a healer should Esuna it when the party needs reliable damage on the Kraken or arms.",
          cues: ["cleave"],
          roleNotes: {
            healer: "Esuna Blind after Ink Jet when it affects damage dealers.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["ffxivinfo", "cgwiki"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Sastasha (Hard)",
      url: "https://consolegameswiki.com/wiki/Sastasha_%28Hard%29",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxivinfo",
      title: "Sastasha Seagrot (Hard) Dungeon",
      url: "https://www.ffxivinfo.com/dungeons/sastasha-seagrot-hard",
      kind: "article",
      author: "Xenor",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "esuna-guide",
      title: "Esuna Necessity Guide",
      url: "https://ffxiv.consolegameswiki.com/wiki/Esuna_Necessity_Guide",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
