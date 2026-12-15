import type { EncounterGuide } from "../types";

/**
 * Covers CFC 595. Yojimbo's reveal is a phase of one trial surface; target names are defensive
 * fallbacks because local data has no trial-specific BNpcName candidate.
 */
export const KUGANE_OHASHI_GUIDE = {
  schemaVersion: 3,
  id: "kugane-ohashi-en-generated-1",
  dutyId: "cfc:595",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "phased-single-boss",
  },
  sections: [
    {
      id: "yojimbo-and-gilgamesh",
      order: 10,
      kind: "boss",
      name: "Yojimbo",
      watch: {
        enterWhen: [{ type: "target", names: ["Yojimbo"] }],
        phases: [
          {
            id: "yojimbo-opening",
            order: 1,
            name: "Yojimbo",
            enterWhen: [{ type: "target", names: ["Yojimbo"] }],
          },
          {
            id: "gilgamesh-reveal",
            order: 2,
            name: "Gilgamesh",
            enterWhen: [{ type: "target", names: ["Gilgamesh"] }],
          },
        ],
      },
      cards: [
        {
          id: "enchain-kill-iron-chains",
          type: "lead",
          placement: "lead",
          mechanicName: "Enchain → Hells' Gate",
          command: "Kill Iron Chains before Hells' Gate finishes.",
          see: "Tanks and healers tether to Gilgamesh, then become chained",
          detail:
            "Chained players die when Hells' Gate completes. DPS should immediately target the chains; chained players move away from Gilgamesh and stack together so the chains are weaker and easier to clear.",
          cues: ["adds", "sequence"],
          roleNotes: {
            tank: "Move away from Gilgamesh and stack with the chained healers.",
            healer: "Move away from Gilgamesh and stack with the chained tanks.",
            melee: "Swap to the targetable Iron Chains immediately.",
            ranged: "Swap to the targetable Iron Chains immediately.",
            caster: "Swap to the targetable Iron Chains immediately.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "eorzean-tavern"],
          },
        },
        {
          id: "inoshikacho-stack-then-scatter",
          type: "mechanic",
          placement: "support",
          mechanicName: "Inoshikacho",
          command: "Loosely stack first, then spread from butterflies.",
          see: "Four butterflies land on players before dropping large circles",
          detail:
            "Starting together clusters their landing points and leaves more bridge to escape. Once the butterflies settle, spread out of each large circle; the hit is heavy enough to kill lower-health players.",
          cues: ["spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "eorzean-tavern"],
          },
        },
        {
          id: "icewind-gekko-move-then-hold-spread",
          type: "mechanic",
          placement: "support",
          mechanicName: "Icewind + Gekko",
          command: "Take an Icewind gap; spread and hold your donut center.",
          see: "Crisscrossing white lines appear as every player gets a Gekko circle",
          detail:
            "Move from the first Icewind safe squares to the new safe squares after its follow-up. Gekko's initial circles must not overlap, then each player must remain in the small safe center of their own pink donut.",
          cues: ["lane", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "eorzean-tavern"],
          },
        },
        {
          id: "embodiment-separate-and-burn",
          type: "mechanic",
          placement: "support",
          mechanicName: "Embodiment → Ame-no-Murakumo",
          command: "Tanks separate; burn both Embodiments quickly.",
          see: "Both tanks receive Flare markers and an Embodiment jumps to each",
          detail:
            "Put the proximity hits in opposite corners and keep the adds apart: together they become almost invulnerable. Kill both before Divine Epicness fills to reduce the following Ame-no-Murakumo raidwide.",
          cues: ["adds", "proximity"],
          roleNotes: {
            tank: "Take your Flare to an opposite corner and keep the adds separated.",
            healer: "Prepare for two proximity hits, then Ame-no-Murakumo.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "eorzean-tavern"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "console-games-wiki",
      title: "Kugane Ohashi",
      url: "https://ffxiv.consolegameswiki.com/wiki/Kugane_Ohashi",
      kind: "wiki",
      revision: "oldid 1437490",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "Kugane Ohashi Guide – Yojimbo & Gilgamesh Trial Mechanics",
      url: "https://eorzeantavern.com/kugane-ohashi/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV datamining: ContentFinderCondition, BNpcName, and Action sheets",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "autoduty",
      title: "AutoDuty: Kugane Ohashi route",
      url: "https://github.com/ffxivcode/AutoDuty",
      kind: "code",
      revision: "b0547001a582587ded977d08cb4c54fce7d42df7",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
