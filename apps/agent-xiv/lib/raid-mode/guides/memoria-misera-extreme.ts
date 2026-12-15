import type { EncounterGuide } from "../types";

/**
 * Covers CFC 725 only: the synced Shadowbringers Extreme trial, not the Bozja solo duty that
 * shares its premise.
 */
export const MEMORIA_MISERA_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "memoria-misera-extreme-en-generated-1",
  dutyId: "cfc:725",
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
      id: "varis",
      order: 10,
      kind: "boss",
      name: "Varis yae Galvus",
      watch: {
        enterWhen: [{ type: "target", nameIds: [9341], names: ["Varis yae Galvus"] }],
      },
      cards: [
        {
          id: "altius-terminus-est-crosses",
          type: "lead",
          placement: "lead",
          mechanicName: "Altius → Terminus Est",
          command: "Place crosses together; rotate off their lines.",
          see: "Altius casts and every player receives a glowing X",
          detail:
            "The X records your facing and later fires a long line. Use the party's agreed bait so the lines overlap, then move to the open side. Do not let the follow-up push you into the glowing wall.",
          cues: ["lane", "sequence"],
          castBar: {
            abilityName: "Altius",
            followupAbilityNames: ["Terminus Est"],
            sourceIds: ["cgwiki", "game-data", "joonbob"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "game-data", "joonbob"],
          },
        },
        {
          id: "alea-iacta-est-five-swings",
          type: "mechanic",
          placement: "support",
          mechanicName: "Alea Iacta Est",
          command: "Dodge the front swings; cross behind for the last.",
          see: "Varis turns to a player and casts Alea Iacta Est",
          detail:
            "Four wide swings strike in front of Varis, then the delayed fifth strikes behind him. Follow the boss's facing rather than assuming a fixed safe side.",
          cues: ["cleave", "sequence"],
          castBar: {
            abilityName: "Alea Iacta Est",
            sourceIds: ["cgwiki", "game-data", "joonbob"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "game-data", "joonbob"],
          },
        },
        {
          id: "gunshield-charge-response",
          type: "mechanic",
          placement: "support",
          mechanicName: "Gunshield charge",
          command: "Read the Gunshield, then prepare before 100% Charge.",
          see: "A Gunshield cast starts the duty Charge gauge",
          detail:
            "Loaded hits every player, so spread. Electrified knocks back, so stay central or use knockback resistance. Reinforced shields sides of Varis; attack and stand on the unshielded side. The effect waits for Charge to fill, so solve the overlapping mechanic first.",
          cues: ["knockback", "spread"],
          castBar: {
            abilityName: "Loaded Gunshield",
            alternateAbilityNames: ["Electrified Gunshield", "Reinforced Gunshield"],
            sourceIds: ["cgwiki", "gamer-escape", "game-data", "joonbob"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "game-data", "joonbob"],
          },
        },
        {
          id: "fortius-rotating-cones",
          type: "mechanic",
          placement: "support",
          mechanicName: "Fortius",
          command: "Spread and drop puddles; move inward through the rotation.",
          see: "Varis casts Fortius in the final sequence",
          detail:
            "The opening hit aims a cone at each player and leaves a puddle. Keep your assigned spread spot clean, then move directly toward Varis and follow the rotating safe cones; do not sidestep through another player's lane.",
          cues: ["spread", "sequence"],
          castBar: {
            abilityName: "Fortius",
            sourceIds: ["cgwiki", "gamer-escape", "game-data", "joonbob"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "game-data", "joonbob"],
          },
        },
        {
          id: "citius-shared-tankbuster",
          type: "mechanic",
          placement: "support",
          mechanicName: "Citius",
          command: "Tanks stack and mitigate; party stay behind Varis.",
          see: "Varis casts Citius",
          detail:
            "Citius is a shared cone tankbuster. Keep its cleave away from the party; an invulnerability is a valid planned alternative when the group agrees on it.",
          cues: ["tankbuster", "cleave"],
          castBar: {
            abilityName: "Citius",
            sourceIds: ["cgwiki", "gamer-escape", "game-data", "joonbob"],
          },
          roleNotes: {
            tank: "Meet for the shared hit and use assigned mitigation or invulnerability.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "game-data", "joonbob"],
          },
        },
        {
          id: "festina-lente-light-parties",
          type: "mechanic",
          placement: "support",
          mechanicName: "Festina Lente",
          command: "Split into the assigned four-player healer groups.",
          see: "Both healers receive stack markers",
          detail:
            "Each healer needs a separate four-player stack. Set the two light parties before pull so the split stays reliable during Gunshield overlaps.",
          cues: ["stack"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "joonbob"],
          },
        },
        {
          id: "magitek-shield-check",
          type: "mechanic",
          placement: "support",
          mechanicName: "Magitek shield check",
          command: "Burn the shield; stack Torch and spread Spark.",
          see: "Varis gains a targetable shield before a long Altius",
          detail:
            "Destroy the shield before its Altius wipe. During the check, Magitek Torch is the shared line soak and Magitek Spark gives each player a line, so use the party's assigned stack or spread response.",
          cues: ["adds", "line-stack"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "joonbob"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Memoria Misera (Extreme)",
      url: "https://ffxiv.consolegameswiki.com/wiki/Memoria_Misera_(Extreme)",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-escape",
      title: "Memoria Misera (Extreme) Guide",
      url: "https://ffxiv.gamerescape.com/wiki/Guide:Memoria_Misera_(Extreme)_Guide",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "joonbob",
      title: "Pickup Guide | Memoria Misera Extreme",
      url: "https://www.youtube.com/watch?v=5nxprtwiUJI",
      kind: "video",
      author: "Joonbob",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: CFC 725, Varis yae Galvus, and actions",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
