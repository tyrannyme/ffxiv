import type { EncounterGuide } from "../types";

/** Covers the level 50 Extreme Ifrit trial. */
export const THE_BOWL_OF_EMBERS_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "the-bowl-of-embers-extreme-en-generated-1",
  dutyId: "cfc:63",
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
      id: "ifrit",
      order: 10,
      kind: "boss",
      name: "Ifrit",
      bossNameId: 1185,
      watch: {
        enterWhen: [{ type: "target", names: ["Ifrit"], nameIds: [1185] }],
      },
      cards: [
        {
          id: "infernal-nails-kill-one-at-a-time",
          type: "lead",
          placement: "lead",
          mechanicName: "Infernal Nails",
          command: "Kill Nails one at a time; finish all before Hellfire.",
          see: "Infernal Nails appear and Ifrit becomes unavailable",
          detail:
            "Each Nail death triggers raidwide Infernal Surge and a brief vulnerability increase, so do not AoE several down together. The waves escalate, ending with 13 Nails and a large central Nail; save burst or melee Limit Break for that final check.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "bossmod"],
          },
        },
        {
          id: "incinerate-suppuration-swap",
          type: "mechanic",
          placement: "support",
          mechanicName: "Suppuration tank swap",
          command: "Swap before Suppuration stacks become dangerous.",
          see: "The active tank builds Suppuration from Incinerate",
          detail:
            "Keep Ifrit facing the wall: Incinerate is an uncast frontal cleave. The incoming tank must Provoke and take him cleanly so the previous tank can let the maximum-HP reduction expire.",
          cues: ["tankbuster", "cleave"],
          roleNotes: {
            tank: "Plan each Provoke/Shirk swap before the active tank is at unsafe maximum HP.",
            healer: "Expect healing to tighten as the active tank's Suppuration stacks rise.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "searing-wind-healer-separate",
          type: "mechanic",
          placement: "support",
          mechanicName: "Searing Wind",
          command: "Affected healer: separate from everyone until it ends.",
          see: "A healer receives the Searing Wind effect",
          detail:
            "The periodic blast damages and knocks back nearby allies, not its target. Use a separate safe area through Plumes and Cyclones; the other healer stays with the group.",
          cues: ["spread", "knockback"],
          roleNotes: {
            healer:
              "Trade the isolated position as Ifrit assigns Searing Wind to the other healer.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "bossmod"],
          },
        },
        {
          id: "infernal-fetters-stay-close",
          type: "mechanic",
          placement: "support",
          mechanicName: "Infernal Fetters",
          command: "Stay close to your tether partner.",
          see: "A DPS and off-tank are linked by Infernal Fetters",
          detail:
            "Distance makes the tether's damage, vulnerability, and damage penalty worse. Coordinate around the off-tank's swap position without crossing Ifrit's frontal cleave.",
          cues: ["sequence"],
          roleNotes: {
            tank: "The tethered off-tank still needs room to take the planned swap.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "bossmod"],
          },
        },
        {
          id: "final-hellfire-enrage",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Final Hellfire",
          command: "Defeat Ifrit before the final Hellfire finishes.",
          see: "No Nails appear before Ifrit begins another Hellfire",
          detail:
            "After the third Nail check, the next Hellfire is a hard enrage rather than another add phase.",
          cues: ["raidwide"],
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
      title: "The Bowl of Embers (Extreme)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Bowl_of_Embers_%28Extreme%29",
      kind: "wiki",
      revision: "oldid 1439246",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxivinfo",
      title: "Ifrit (Extreme) Trial",
      url: "https://www.ffxivinfo.com/trials/ifrit-extreme",
      kind: "article",
      author: "Xenor",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "The Bowl of Embers (Extreme) Guide – Ifrit Trial Mechanics",
      url: "https://eorzeantavern.com/the-bowl-of-embers-extreme/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Bowl of Embers (Extreme)",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Extreme/Ex4Ifrit",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
