import type { EncounterGuide } from "../types";

/**
 * Covers CFC 64 only: The Navel (Extreme), not the Normal, Hard, or Unreal versions of Titan.
 */
export const THE_NAVEL_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "the-navel-extreme-en-generated-1",
  dutyId: "cfc:64",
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
      id: "titan-extreme",
      order: 10,
      kind: "boss",
      name: "Titan",
      bossNameId: 1801,
      watch: {
        enterWhen: [{ type: "target", names: ["Titan"], nameIds: [1801] }],
        phases: [
          {
            id: "titan-opening",
            order: 1,
            name: "Titan",
            enterWhen: [{ type: "target", names: ["Titan"], nameIds: [1801] }],
          },
          {
            id: "titans-heart",
            order: 2,
            name: "Titan's Heart",
            enterWhen: [
              {
                type: "target",
                names: ["Titan's Heart"],
                nameIds: [1802],
              },
            ],
          },
        ],
      },
      cards: [
        {
          id: "gaols-use-knockback-to-free-healer",
          type: "lead",
          placement: "lead",
          mechanicName: "Granite Gaol → Upheaval",
          command: "Break the DPS Gaol; let Upheaval free the healer.",
          see: "A DPS and healer are marked for linked Granite Gaols",
          detail:
            "Put the DPS Gaol under Titan and the healer's at the far edge, separated so the tether does not strengthen them. Kill the DPS Gaol, then use Upheaval's knockback toward the healer Gaol; do not free that healer into the following Landslide.",
          cues: ["adds", "knockback"],
          castActionIds: [645, 1652, 1466],
          castBar: {
            abilityName: "Upheaval",
            sourceIds: ["bossmod", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "lodestone-guide", "bossmod", "game-data"],
          },
        },
        {
          id: "titans-heart-burn-before-earthen-fury",
          type: "mechanic",
          placement: "support",
          mechanicName: "Titan's Heart",
          command: "Burn Titan's Heart before the third Weight.",
          see: "Titan vanishes and Titan's Heart becomes targetable",
          detail:
            "This is the damage check. Continue to respect Gaols, Landslide, and bombs, but return to the Heart immediately after freeing anyone; if it survives through the third Weight of the Land, Earthen Fury wipes the party.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "bombs-and-landslide-follow-detonation-order",
          type: "mechanic",
          placement: "support",
          mechanicName: "Bomb Boulders + Landslide",
          command: "Dodge Landslide, then enter the first blast's space.",
          see: "Bomb Boulders land in sequence as Titan begins Landslide",
          detail:
            "Bombs explode in their landing order. Start near a late bomb, leave the Landslide line, and move into space cleared by the early explosion for the remaining detonations. Do not commit to a fixed clock position: the visible order is the cue.",
          cues: ["sequence", "lane"],
          castActionIds: [1467, 1468, 1471],
          castBar: {
            abilityName: "Landslide",
            sourceIds: ["bossmod", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "eorzean-tavern", "bossmod", "game-data"],
          },
        },
        {
          id: "mountain-buster-swap-stacks",
          type: "mechanic",
          placement: "support",
          mechanicName: "Mountain Buster",
          command: "Mitigate Mountain Buster; swap after 2–3 stacks.",
          see: "Titan turns to the active tank between mechanics",
          detail:
            "Mountain Buster is an uncast frontal cleave that applies stacking Physical Vulnerability Up outside the Heart phase. Keep Titan faced away from the party and use the off-tank to take over before stacks become unsafe.",
          cues: ["tankbuster", "cleave"],
          castActionIds: [1464],
          roleNotes: {
            tank: "Mitigate every hit, face Titan away, and provoke at 2–3 stacks.",
            healer: "Plan targeted healing and mitigation for each uncast cleave.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod", "game-data"],
          },
        },
        {
          id: "post-heart-gaolers-kill-and-avoid-puddles",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Granite Gaolers",
          command: "Off-tank the Gaolers aside; kill them before puddles trap you.",
          see: "Two Granite Gaolers appear after Titan's Heart breaks",
          detail:
            "Pick both adds up away from the party while the group burns them. Their deaths leave persistent ground hazards, so keep their placement clear of the boss group's movement space and continue prioritizing incoming Landslides and bombs.",
          cues: ["adds", "poison"],
          roleNotes: {
            tank: "Pick up both Gaolers and hold them away from Titan and the party.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["ffxivinfo", "lodestone-guide", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: The Navel (Extreme)",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/589c727302e/",
      kind: "official",
      author: "Square Enix",
      revision: "retrieved-2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Navel (Extreme)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Navel_(Extreme)",
      kind: "wiki",
      revision: "retrieved-2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxivinfo",
      title: "Titan (Extreme) Trial",
      url: "https://www.ffxivinfo.com/trials/titan-extreme",
      kind: "article",
      author: "Xenor",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "Titan Extreme Guide — The Navel",
      url: "https://eorzeantavern.com/the-navel-extreme/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "lodestone-guide",
      title: "Mentor Roulette Macros — ARR Extremes: Titan Extreme",
      url: "https://na.finalfantasyxiv.com/lodestone/character/41205131/blog/5298901/",
      kind: "community",
      author: "Peregrine Waster",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Navel (Extreme)",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Extreme/Ex3Titan",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: CFC 64, Titan identities, and actions",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
