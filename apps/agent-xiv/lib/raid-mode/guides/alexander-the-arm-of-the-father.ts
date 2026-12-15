import type { EncounterGuide } from "../types";

/**
 * Covers the normal mode. Identity and timed action rows come from local game data; reaction
 * priorities are corroborated by current guide sources.
 */
export const ALEXANDER_THE_ARM_OF_THE_FATHER_GUIDE = {
  schemaVersion: 3,
  id: "alexander-the-arm-of-the-father-en-generated-1",
  dutyId: "cfc:114",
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
      id: "living-liquid",
      order: 10,
      kind: "boss",
      name: "Living Liquid",
      bossNameId: 3765,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Living Liquid", "living liquid"],
            nameIds: [3765, 9211],
          },
        ],
      },
      cards: [
        {
          id: "living-liquid-tornado-adds",
          type: "lead",
          placement: "lead",
          mechanicName: "Tornado adds",
          command: "Kill lubricants before the edge · Stun Piston Mucilage",
          see: "Small Gear and larger Piston Lubricants leave the central tornado",
          detail:
            "An add that reaches the electrified rim deals heavy raid damage. Piston Lubricants accelerate after Mucilage, so stun that cast to buy time; heal through the small death explosions.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "lodestone-guide", "game-data"],
          },
        },
        {
          id: "living-liquid-drainage",
          type: "mechanic",
          placement: "support",
          mechanicName: "Drainage",
          command: "Pass the orange tether to a tank · Then separate",
          see: "An orange tether links Living Liquid to one player",
          detail:
            "A tank should intercept it, then move away from everyone before it expires. The resulting hit is lethal to nearby non-tanks.",
          cues: ["tankbuster"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "lodestone-guide"],
          },
        },
        {
          id: "living-liquid-ferrofluid",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ferrofluid",
          command: "Opposite signs: separate · Matching signs: meet centrally",
          see: "Two players receive red plus or blue minus signs",
          detail:
            "Opposite charges pull together; matching charges push apart. Use the center so the forced movement cannot send you into the damaging central pool or electrified rim.",
          cues: ["push"],
          castActionIds: [3858],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "lodestone-guide", "game-data"],
          },
        },
        {
          id: "living-liquid-split-hands",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Liquid Limb",
          command: "Off-tank the split hand · Face both hands away",
          see: "The hand splits and a Liquid Limb appears",
          detail:
            "Pick up the clone promptly and keep the two hands separated from the party and each other; their cleaves apply Blunt Resistance Down.",
          cues: ["cleave"],
          roleNotes: {
            tank: "Each tank holds one hand; do not point either cleave through the party.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "lodestone-guide"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Alexander - The Arm of the Father",
      url: "https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Arm_of_the_Father",
      kind: "wiki",
      revision: "oldid 1335429",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-escape",
      title: "Alexander - The Arm of the Father",
      url: "https://ffxiv.gamerescape.com/wiki/Alexander_-_The_Arm_of_the_Father",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "lodestone-guide",
      title: "Condensed Raid Guides V: Mhach + Alexander",
      url: "https://na.finalfantasyxiv.com/lodestone/character/1039312/blog/3939753/",
      kind: "community",
      author: "Tiercel Noire",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV datamining game sheets",
      url: "https://github.com/xivdev/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
