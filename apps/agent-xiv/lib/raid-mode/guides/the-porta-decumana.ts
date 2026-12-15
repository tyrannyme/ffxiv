import type { EncounterGuide } from "../types";

/**
 * Covers the post-6.1 four-player trial. This deliberately does not reuse the retired eight-player
 * Praetorium encounter or Ultima's Bane.
 */
export const THE_PORTA_DECUMANA_GUIDE = {
  schemaVersion: 3,
  id: "the-porta-decumana-en-generated-1",
  dutyId: "cfc:830",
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
      id: "ultima-weapon",
      order: 10,
      kind: "boss",
      name: "The Ultima Weapon",
      bossNameId: 2137,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["The Ultima Weapon"],
            nameIds: [2137],
          },
        ],
        phases: [
          {
            id: "primal-aspects",
            order: 1,
            name: "Primal aspects",
            enterWhen: [
              {
                type: "target",
                names: ["The Ultima Weapon"],
                nameIds: [2137],
              },
            ],
          },
          {
            id: "ultima-weapon-unbound",
            order: 2,
            name: "Ultima Weapon unbound",
            enterWhen: [{ type: "cast", actionIds: [29022] }],
          },
        ],
      },
      cards: [
        {
          id: "titan-markers-and-lines",
          type: "lead",
          placement: "lead",
          mechanicName: "Titan's earth attacks",
          command: "Leave the landing marker and every line or circle.",
          see: "Titan descends on a proximity marker, then line and circle AoEs appear",
          detail:
            "Run far from Geocrush's landing marker. After Titan lands, prioritize the Landslide line, then take any open floor outside Weight of the Land circles.",
          cues: ["proximity", "sequence"],
          castActionIds: [28999, 29000, 29001],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "garuda-donut-and-shriek",
          type: "mechanic",
          placement: "support",
          mechanicName: "Eye of the Storm → Mistral Shriek",
          command: "Go center, then run away from Garuda.",
          see: "A donut fills the edge, then Garuda moves to an arena edge",
          detail:
            "The center is safe for Eye of the Storm. As soon as Garuda relocates, cross the arena away from her point-blank Mistral Shriek.",
          cues: ["donut", "sequence"],
          castActionIds: [28980, 28997],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "ifrit-knockback-plumes",
          type: "mechanic",
          placement: "support",
          mechanicName: "Vulcan Burst → Radiant Plume",
          command: "Let the knockback send you out, then return center.",
          see: "Ifrit knocks the party from the center and circles appear at the edge",
          detail:
            "Avoid the edge plumes by moving back toward the center after Vulcan Burst. Knockback immunity also prevents the push.",
          cues: ["knockback", "sequence"],
          castActionIds: [29003, 28983],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "aetheroplasm-soak",
          type: "mechanic",
          placement: "support",
          mechanicName: "Aetheric Boom → Aetheroplasm",
          command: "Soak one orb from each tethered pair.",
          see: "A knockback resolves and paired tethered orbs begin drawing together",
          detail:
            "Pop one orb in each pair before the partners collide. Taking an orb hurts but prevents the much larger collision damage; use knockback immunity for Aetheric Boom if available.",
          cues: ["knockback", "adds"],
          castActionIds: [29015, 29016, 29017],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "fandom", "bossmod"],
          },
        },
        {
          id: "citadel-buster",
          type: "mechanic",
          placement: "support",
          mechanicName: "Citadel Buster",
          command: "Get out of Ultima Weapon's front.",
          see: "A glowing green line builds in front of the boss",
          detail:
            "There is no orange floor telegraph. The cast faces a player and the line is wide, so move to either flank instead of trusting the floor.",
          cues: ["lane"],
          castActionIds: [29020],
          castBar: {
            abilityName: "Citadel Buster",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "fandom", "bossmod"],
          },
        },
        {
          id: "ultima-limit-break",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ultima",
          command: "Use DPS Limit Break as soon as Hydaelyn fills it.",
          see: "The boss centers itself and begins the long Ultima cast",
          detail:
            "This is a hard enrage. Keep attacking, then spend the filled level-3 Limit Break immediately to kill the boss before the cast completes.",
          cues: ["raidwide"],
          castActionIds: [29024],
          castBar: {
            abilityName: "Ultima",
            sourceIds: ["cgwiki", "thonky", "fandom", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "fandom", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: The Porta Decumana",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/f369418dbf8/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.55",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "patch-6-1",
      title: "Patch 6.1 Notes",
      url: "https://na.finalfantasyxiv.com/lodestone/topics/detail/808eb196b065ebd1b6ec130fac1402d99f7f90a4",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 6.1",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Porta Decumana",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Porta_Decumana",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Porta Decumana — Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-porta-decumana",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "fandom",
      title: "The Porta Decumana",
      url: "https://finalfantasy.fandom.com/wiki/The_Porta_Decumana",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Porta Decumana modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Trial/T04PortaDecumana",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
