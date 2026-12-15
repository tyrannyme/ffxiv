import type { EncounterGuide } from "../types";

/** Reaction-first guide for the level 50 Hard trial, not Normal or Extreme. */
export const THE_HOWLING_EYE_HARD_GUIDE = {
  schemaVersion: 3,
  id: "the-howling-eye-hard-en-generated-1",
  dutyId: "cfc:61",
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
      id: "garuda",
      order: 10,
      kind: "boss",
      name: "Garuda",
      bossNameId: 1644,
      watch: {
        enterWhen: [{ type: "target", names: ["Garuda"], nameIds: [1644] }],
        phases: [
          {
            id: "monolith-phase",
            order: 1,
            name: "Monolith phase",
            enterWhen: [{ type: "target", names: ["Garuda"], nameIds: [1644] }],
          },
          {
            id: "storm-phase",
            order: 2,
            name: "Storm phase",
            enterWhen: [{ type: "cast", actionIds: [1385] }],
          },
        ],
      },
      cards: [
        {
          id: "monoliths-survive-aerial-blast",
          type: "lead",
          placement: "lead",
          mechanicName: "Monoliths → Aerial Blast",
          command: "Keep Garuda and splash damage off the monoliths.",
          see: "Four stacks of stone monoliths stand in the arena center",
          detail:
            "Their remaining health reduces Aerial Blast. Keep at least six stones alive: move Garuda away, spread for Friction, and clear Razor Plumes before they chew the stacks.",
          cues: ["adds", "raidwide"],
          castActionIds: [1385],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "bossmod"],
          },
        },
        {
          id: "mistral-hide-behind-monoliths",
          type: "mechanic",
          placement: "support",
          mechanicName: "Mistral Shriek / Mistral Song",
          command: "Break line of sight behind a monolith.",
          see: "Garuda vanishes, reappears, and begins either Mistral cast",
          detail:
            "Both attacks heavily punish anyone she can see. Use the monolith stacks as cover, then return to Garuda after the blast resolves.",
          cues: ["raidwide"],
          castActionIds: [1384, 1390],
          castBar: {
            abilityName: "Mistral Shriek",
            alternateAbilityNames: ["Mistral Song"],
            sourceIds: ["cgwiki", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "bossmod"],
          },
        },
        {
          id: "satin-plume-preempts-sleep",
          type: "mechanic",
          placement: "support",
          mechanicName: "Satin Plume",
          command: "Swap to Satin Plume and kill it first.",
          see: "A single Satin Plume appears among the new plumes",
          detail:
            "It can put the whole party to sleep. In the storm phase, this is more urgent than the ordinary Razor Plumes.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "bossmod"],
          },
        },
        {
          id: "clone-green-tether-first",
          type: "mechanic",
          placement: "support",
          mechanicName: "Chirada and Suparna",
          command: "Kill the green-tether clone first.",
          see: "Chirada and Suparna spawn with green and red tethers to Garuda",
          detail:
            "The green tether heals Garuda; the red tether raises her damage. Tanks separate and face the surviving clone away from the party while everyone burns the green tether.",
          cues: ["adds", "sequence"],
          roleNotes: {
            tank: "Pick up and face the non-focus clone away from the group.",
            healer: "Expect heavier tank damage while the red tether is active.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Howling Eye (Hard)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Howling_Eye_(Hard)",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxivinfo",
      title: "Garuda (Hard) Trial",
      url: "https://www.ffxivinfo.com/trials/garuda-hard",
      kind: "article",
      author: "Xenor",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Howling Eye (Hard)",
      url: "https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Trial/T06GarudaH/T06GarudaH.cs",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: CFC 61, BNpcName 1644, and Garuda actions",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
