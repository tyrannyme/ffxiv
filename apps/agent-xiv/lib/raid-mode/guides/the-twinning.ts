import type { EncounterGuide } from "../types";

/**
 * Target identities and action names/cast durations are verified from the local game sheets;
 * reaction priority is corroborated by current practitioner guides.
 */
export const THE_TWINNING_GUIDE = {
  schemaVersion: 3,
  id: "the-twinning-en-generated-1",
  dutyId: "cfc:655",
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
      id: "alpha-zaghnal",
      order: 10,
      kind: "boss",
      name: "Alpha Zaghnal",
      bossNameId: 8162,
      watch: {
        enterWhen: [{ type: "target", names: ["Alpha Zaghnal"], nameIds: [8162] }],
      },
      cards: [
        {
          id: "alpha-forlorn-impact-cages",
          type: "lead",
          placement: "lead",
          mechanicName: "Forlorn Impact",
          command: "Aim your numbered line away from every containment cage.",
          see: "Players receive 1–4 markers before Alpha fires in order",
          detail:
            "Spread so each line misses other players and both side walls. A line that hits a containment unit releases a Beta Zaghnal that attacks the player who broke it.",
          cues: ["sequence", "adds"],
          castActionIds: [15713, 15718, 15719, 15720],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "nyacchi", "game-data"],
          },
        },
        {
          id: "alpha-charge-eradicated-puddles",
          type: "mechanic",
          placement: "support",
          mechanicName: "Charge Eradicated",
          command: "Stack twice, moving the second hit to clean floor.",
          see: "A stack marker appears, then a second one follows",
          detail:
            "Each stack leaves a large burning puddle. Resolve the first together, then move the next stack away from its puddle.",
          cues: ["stack", "sequence"],
          castActionIds: [15715],
          castBar: {
            abilityName: "Charge Eradicated",
            sourceIds: ["cgwiki", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "nyacchi", "game-data"],
          },
        },
      ],
    },
    {
      id: "mithridates",
      order: 20,
      kind: "boss",
      name: "Mithridates",
      bossNameId: 8165,
      watch: {
        enterWhen: [{ type: "target", names: ["Mithridates"], nameIds: [8165] }],
      },
      cards: [
        {
          id: "mithridates-laserblade-gap",
          type: "lead",
          placement: "lead",
          mechanicName: "Laserblade",
          command: "Take a lattice gap; keep room to dodge the overlap.",
          see: "Six crossing line telegraphs form a grid",
          detail:
            "Laserblade later overlaps Electric Discharge or Allagan Thunder. Choose a gap that is also clear of purple orbs, then spread if you are marked.",
          cues: ["lane", "sequence"],
          castActionIds: [15851, 15852],
          castBar: {
            abilityName: "Laserblade",
            sourceIds: ["cgwiki", "nowff14", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "nyacchi", "nowff14", "game-data"],
          },
        },
        {
          id: "mithridates-allagan-thunder-spread",
          type: "mechanic",
          placement: "support",
          mechanicName: "Allagan Thunder",
          command: "Spread your circle in the safe space; do not chase another gap.",
          see: "A circular AoE marker appears on players during the overlap",
          detail:
            "In the late combination, only the tank and healer receive these circles. Keep the lattice and orb solution first, then separate within it.",
          cues: ["spread", "lane"],
          castActionIds: [15854, 15855],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "nowff14", "game-data"],
          },
        },
      ],
    },
    {
      id: "the-tycoon",
      order: 30,
      kind: "boss",
      name: "The Tycoon",
      bossNameId: 8167,
      watch: {
        enterWhen: [{ type: "target", names: ["The Tycoon"], nameIds: [8167] }],
      },
      cards: [
        {
          id: "tycoon-crossray-stasis",
          type: "lead",
          placement: "lead",
          mechanicName: "Magitek Crossray",
          command: "Stand inside Tycoon; never touch a stopped laser.",
          see: "Four cardinal lasers freeze just outside the boss",
          detail:
            "Crossray fires outward from outside Tycoon's hitbox, so its center is safe. Touching a time-stopped laser triggers Temporal Paradox and damages the whole party.",
          cues: ["lane", "raidwide"],
          castActionIds: [15864],
          castBar: {
            abilityName: "Magitek Crossray",
            sourceIds: ["cgwiki", "nowff14", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "nyacchi", "nowff14", "game-data"],
          },
        },
        {
          id: "tycoon-defensive-array-camera",
          type: "mechanic",
          placement: "support",
          mechanicName: "Defensive Array",
          command: "Turn the camera and find the gap between edge lasers.",
          see: "Time-stopped lasers form from Tycoon bits at the arena edge",
          detail:
            "Unlike Crossray, these lasers travel inward from the perimeter after stasis ends. Find their origin and hold a clear lane; do not cross a frozen beam.",
          cues: ["lane", "sequence"],
          castActionIds: [15858, 15859, 15860],
          castBar: {
            abilityName: "Defensive Array",
            sourceIds: ["cgwiki", "nowff14", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "nyacchi", "nowff14", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Twinning",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Twinning",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "nyacchi",
      title: "The Twinning guide",
      url: "https://www.nyacchi.com/the-twinning/",
      kind: "article",
      author: "Nyacchi",
      revision: "2024-06-10",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "nowff14",
      title: "The Twinning guide",
      url: "https://nowff14.blogspot.com/2020/07/The-Twinning.html",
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
  ],
} as const satisfies EncounterGuide;
