import type { EncounterGuide } from "../types";

/**
 * Covers the Extreme, level synced. Target identity is sheet-verified, with no live phase signals.
 */
export const THE_MINSTRELS_BALLAD_HYDAELYNS_CALL_GUIDE = {
  schemaVersion: 3,
  id: "the-minstrels-ballad-hydaelyns-call-en-generated-1",
  dutyId: "cfc:791",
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
      id: "hydaelyn-extreme",
      order: 10,
      kind: "boss",
      name: "Hydaelyn",
      watch: {
        enterWhen: [{ type: "target", names: ["Hydaelyn"], nameIds: [10453] }],
      },
      cards: [
        {
          id: "crystallize-resolve-weapon-then-element",
          type: "lead",
          placement: "lead",
          mechanicName: "Crystallize",
          command: "Resolve the weapon first, then the element.",
          see: "Crystallize casts as a colored weapon form appears",
          detail:
            "Red chakrams: move close for the donut. Green staff: move out. Blue sword: take an intercardinal gap. Then resolve Water in two light parties, Ice spread, or Earth as a full stack.",
          cues: ["sequence", "spread"],
          castBar: {
            abilityName: "Crystallize",
            sourceIds: ["akhmorning", "icy-veins", "game-data", "bossmod"],
          },
          castActionIds: [26010, 26011, 26012, 26013, 26014, 28373],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["akhmorning", "icy-veins", "game-data", "bossmod"],
          },
        },
        {
          id: "crystal-adds-kill-glowing-first",
          type: "duty-note",
          placement: "support",
          when: "Crystal and Echo intermission",
          severity: "wipe-risk",
          command: "Kill glowing crystals first; keep Echoes away.",
          see: "Six crystals appear and one side begins glowing",
          detail:
            "Each Echo tethers to nearby crystals, accelerating Conviction—especially glowing ones. Tanks pick up an Echo each, keep them away from the glowing crystals, and mitigate their heavy autos.",
          cues: ["adds"],
          roleNotes: {
            tank: "Take one Echo each; do not let either tether to glowing crystals.",
            healer: "Plan strong healing and mitigation for Echo auto-attacks and Exodus.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["akhmorning", "cgwiki", "icy-veins", "bossmod"],
          },
        },
        {
          id: "lightwave-one-hide-and-role-split",
          type: "mechanic",
          placement: "support",
          mechanicName: "Lightwave I and Infralateral Arc",
          command: "Hide behind crystals; split by role for Arc.",
          see: "Two waves approach four crystals",
          detail:
            "Start behind the crystal the waves will not hit. After two explosions, tanks, healers, and DPS each take a separate crystal: it blocks the next blast while avoiding Infralateral Arc's role-targeted cleaves.",
          cues: ["sequence", "cleave"],
          castBar: {
            abilityName: "Lightwave",
            followupAbilityNames: ["Infralateral Arc"],
            sourceIds: ["akhmorning", "icy-veins", "cgwiki", "game-data", "bossmod"],
          },
          castActionIds: [26259, 26217],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["akhmorning", "icy-veins", "cgwiki", "game-data", "bossmod"],
          },
        },
        {
          id: "lightwave-two-center-then-behind-boss",
          type: "mechanic",
          placement: "support",
          mechanicName: "Lightwave II and Heros's Glory",
          command: "Use center LoS; finish behind Hydaelyn.",
          see: "A center crystal, four corner crystals, and waves appear",
          detail:
            "Dodge the first four explosions behind the center crystal, moving around it between hits. Let Heros's Glory finish before moving; for the final blast, use the corner crystal behind Hydaelyn to avoid both the frontal cleave and explosion.",
          cues: ["sequence", "cleave"],
          castBar: {
            abilityName: "Lightwave",
            followupAbilityNames: ["Heros's Glory"],
            sourceIds: ["akhmorning", "icy-veins", "cgwiki", "game-data", "bossmod"],
          },
          castActionIds: [26259, 26024],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["akhmorning", "icy-veins", "cgwiki", "game-data", "bossmod"],
          },
        },
        {
          id: "aureole-read-safe-slice",
          type: "mechanic",
          placement: "support",
          mechanicName: "Aureole and Lateral Aureole",
          command: "Aureole: sides; Lateral: front or back.",
          see: "Hydaelyn begins an Aureole cast",
          detail:
            "Aureole cleaves front and back, leaving narrow side slices. Lateral Aureole cleaves both flanks, leaving front and back safe. It can overlap a delayed Crystallize, so do this first.",
          cues: ["cleave"],
          castBar: {
            abilityName: "Aureole",
            alternateAbilityNames: ["Lateral Aureole"],
            sourceIds: ["akhmorning", "icy-veins", "cgwiki", "game-data", "bossmod"],
          },
          castActionIds: [26053, 27793, 28433, 28435],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["akhmorning", "icy-veins", "cgwiki", "game-data", "bossmod"],
          },
        },
        {
          id: "parhelion-water-run-spawn-order",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Parhelion and Subparhelion",
          command: "Light-party stack, then run through spawn order.",
          see: "Three chakram sets land at the arena edge",
          detail:
            "Chakrams fire across the arena in the order they spawned. Water resolves with the first Subparhelion, so start as opposing light parties in front of the third set, then move toward the first set's origin after it fires.",
          cues: ["sequence", "lane"],
          castBar: {
            abilityName: "Parhelion",
            followupAbilityNames: ["Subparhelion"],
            sourceIds: ["akhmorning", "icy-veins", "cgwiki", "game-data", "bossmod"],
          },
          castActionIds: [26032, 27734],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["akhmorning", "icy-veins", "cgwiki", "game-data", "bossmod"],
          },
        },
        {
          id: "lightwave-three-echoes-safe-corner",
          type: "mechanic",
          placement: "support",
          mechanicName: "Lightwave III and Echoes",
          command: "Stack in the open corner; tanks center, others spread.",
          see: "Lightwaves cover three lanes and Echoes begins casting",
          detail:
            "Find the corner with the largest gap and soak all Echoes together. Then tanks pair in center for Mousa's Scorn, non-tanks spread along the sides, and collapse to center after the next waves leave it safe.",
          cues: ["stack", "sequence"],
          castBar: {
            abilityName: "Echoes",
            followupAbilityNames: ["Mousa's Scorn"],
            sourceIds: ["akhmorning", "icy-veins", "cgwiki", "game-data", "bossmod"],
          },
          castActionIds: [26037, 26038, 26039, 26048, 26041],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["akhmorning", "icy-veins", "cgwiki", "game-data", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "akhmorning",
      title: "The Minstrel's Ballad: Call",
      url: "https://www.akhmorning.com/raids/call/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "Hydaelyn's Call Extreme Trial Guide",
      url: "https://www.icy-veins.com/ffxiv/hydaelyns-call-extreme-trial-guide",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Minstrel's Ballad: Hydaelyn's Call",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Minstrel%27s_Ballad%3A_Hydaelyn%27s_Call",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: CFC 791, BNpcName, and Action sheets",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Ex2Hydaelyn encounter module",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Endwalker/Extreme/Ex2Hydaelyn",
      kind: "code",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
