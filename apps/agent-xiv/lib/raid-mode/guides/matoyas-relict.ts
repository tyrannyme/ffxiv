import type { EncounterGuide } from "../types";

/**
 * Identities and action geometry come from current local game data/BossMod; the reaction priority
 * is corroborated by practitioner guides.
 */
export const MATOYAS_RELICT_GUIDE = {
  schemaVersion: 3,
  id: "matoyas-relict-en-generated-1",
  dutyId: "cfc:746",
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
      id: "mudman",
      order: 10,
      kind: "boss",
      name: "Mudman",
      bossNameId: 9735,
      watch: {
        enterWhen: [{ type: "target", names: ["Mudman"], nameIds: [9735] }],
      },
      cards: [
        {
          id: "mudman-peat-pelt",
          type: "lead",
          placement: "lead",
          mechanicName: "Petrified Peat → Peat Pelt",
          command: "Aim your tethered mud ball into an open drain",
          see: "A mud ball tethers to you and the corner drains open",
          detail:
            "Line up the ball through yourself and into an unblocked corner drain. Do not share its path or use a drain occupied by a little Mudman: the ball returns, grows, and deals heavy damage.",
          cues: ["sequence", "spread"],
          castActionIds: [21632, 21634],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "prima", "bossmod"],
          },
        },
        {
          id: "mudman-brittle-breccia",
          type: "mechanic",
          placement: "support",
          mechanicName: "Brittle Breccia",
          command: "Step into the first wave after it resolves",
          see: "Three wide arcs expand from Mudman",
          detail:
            "The 270-degree arc sequence leaves its first hit safe. Moving into that cleared space avoids the following rings; behind Mudman is also safe before the first hit.",
          cues: ["sequence"],
          castActionIds: [21645, 21646, 21647, 21648],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
      ],
    },
    {
      id: "nixie",
      order: 20,
      kind: "boss",
      name: "Nixie",
      bossNameId: 9738,
      watch: {
        enterWhen: [{ type: "target", names: ["Nixie"], nameIds: [9738] }],
      },
      cards: [
        {
          id: "nixie-cloud-adds",
          type: "lead",
          placement: "lead",
          mechanicName: "Pitter-patter → Singin' in the Rain",
          command: "Take a spout to the cloud · Kill the adds",
          see: "Nixie retreats to a cloud and Unfinished Nixies begin singing",
          detail:
            "Use a waterspout near the cloud to launch up, then defeat the adds. Sea Shanty kills everyone left below; if the adds finish their cast, it reaches the cloud too.",
          cues: ["adds", "raidwide"],
          castActionIds: [22920, 22921, 22924],
          castBar: {
            abilityName: "Pitter-patter",
            followupAbilityNames: ["Singin' in the Rain"],
            sourceIds: ["cgwiki", "prima", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "prima", "bossmod"],
          },
        },
        {
          id: "nixie-shower-power",
          type: "mechanic",
          placement: "support",
          mechanicName: "Shower Power",
          command: "Stand in the lane with no glowing pipe",
          see: "Nixie tethers to a wall and three pipes glow blue",
          detail:
            "The three lit pipes fire water lanes. Take the unlit lane, then keep clear of any overlapping waterspouts.",
          cues: ["lane"],
          castActionIds: [22929, 22930],
          castBar: {
            abilityName: "Shower Power",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
      ],
    },
    {
      id: "mother-porxie",
      order: 30,
      kind: "boss",
      name: "Mother Porxie",
      bossNameId: 9741,
      watch: {
        enterWhen: [{ type: "target", names: ["Mother Porxie"], nameIds: [9741] }],
      },
      cards: [
        {
          id: "mother-porxie-barbeque",
          type: "lead",
          placement: "lead",
          mechanicName: "Barbeque",
          command: "Hold away from Porxie · Strafe around the AoEs",
          see: "A fiery zone forms in front of Porxie and wind pulls inward",
          detail:
            "Keep moving away while dodging the line and circle AoEs. You cannot use actions here, and reaching the fiery zone is an instant kill.",
          cues: ["push", "lane"],
          castActionIds: [23331, 22807, 22808, 22821],
          castBar: {
            abilityName: "Barbeque",
            sourceIds: ["cgwiki", "prima", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "prima", "bossmod"],
          },
        },
        {
          id: "mother-porxie-huff-and-puff",
          type: "mechanic",
          placement: "support",
          mechanicName: "Huff and Puff",
          command: "Stand by Porxie to land in the center safe spot",
          see: "Porxie moves to an edge and a donut-shaped danger zone appears",
          detail:
            "Her knockback sends players away from her, into the center safe spot. During the hidden version, kill the wind sprite, note her direction in the air, then use the same positioning.",
          cues: ["knockback", "donut"],
          castActionIds: [22809, 22810, 22811],
          castBar: {
            abilityName: "Huff and Puff",
            sourceIds: ["cgwiki", "prima", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "prima", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Matoya's Relict",
      url: "https://ffxiv.consolegameswiki.com/wiki/Matoya%27s_Relict",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "Matoya's Relict — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/matoyas-relict",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "prima",
      title: "Final Fantasy XIV: Shadowbringers — Matoya's Relict guide",
      url: "https://primagames.com/gaming/final-fantasy-xiv-matoyas-relict-guide",
      kind: "article",
      author: "Tim McDonald",
      revision: "2020-12-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Matoya's Relict modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Shadowbringers/Dungeon/D12MatoyasRelict",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} satisfies EncounterGuide;
