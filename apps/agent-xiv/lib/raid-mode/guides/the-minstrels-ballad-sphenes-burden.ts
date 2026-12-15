import type { EncounterGuide } from "../types";

/**
 * Sparse reaction guide for Dawntrail's third Extreme trial. Queen Eternal
 * remains one tracked encounter through her targetability transition.
 */
export const THE_MINSTRELS_BALLAD_SPHENES_BURDEN_GUIDE = {
  schemaVersion: 3,
  id: "the-minstrels-ballad-sphenes-burden-en-generated-1",
  dutyId: "cfc:1017",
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
      id: "queen-eternal",
      order: 10,
      kind: "boss",
      name: "Queen Eternal",
      bossNameId: 13029,
      watch: {
        enterWhen: [{ type: "target", names: ["Queen Eternal"], nameIds: [13029] }],
      },
      cards: [
        {
          id: "aethertithe-cones-and-line-stacks",
          type: "lead",
          placement: "lead",
          mechanicName: "Aethertithe → Retribute",
          command: "Leave the warped cone; light-party stack after.",
          see: "One third of the floor warps during Aethertithe",
          detail:
            "The cone pulls anyone caught off the platform. After every cone, each healer receives a shared line: split into light parties, keep the two lines apart, and put a tank closest to Queen Eternal.",
          cues: ["line-stack", "sequence"],
          castActionIds: [40972],
          castBar: {
            abilityName: "Aethertithe",
            sourceIds: ["icy-veins", "console-games-wiki", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "bossmod"],
          },
        },
        {
          id: "laws-of-wind-light-party-stacks",
          type: "mechanic",
          placement: "support",
          mechanicName: "Laws of Wind",
          command: "Light-party stack; leave twisters off the paths.",
          see: "Laws of Wind casts and healers receive stack markers",
          detail:
            "Aeroquell leaves lethal twisters. Place the two stacks apart without closing the routes needed for chains, the double cleave, and the east/west knockback.",
          cues: ["stack", "knockback"],
          castActionIds: [40995, 40997],
          castBar: {
            abilityName: "Laws of Wind",
            followupAbilityNames: ["Aeroquell"],
            sourceIds: ["icy-veins", "console-games-wiki", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "bossmod"],
          },
        },
        {
          id: "legitimate-force-double-cleave",
          type: "mechanic",
          placement: "support",
          mechanicName: "Legitimate Force",
          command: "Start opposite the raised hand, then cross after it.",
          see: "One of Queen Eternal's hands raises first",
          detail:
            "The first raised hand determines the first half-room cleave; the opposite side follows immediately. During Wind, also finish on the side your Wind of Change knockback needs.",
          cues: ["cleave", "sequence"],
          castActionIds: [40990, 40992],
          castBar: {
            abilityName: "Legitimate Force",
            sourceIds: ["icy-veins", "console-games-wiki", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "bossmod"],
          },
        },
        {
          id: "laws-of-earth-float-and-towers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Laws of Earth",
          command: "Float across the gap; land before soaking towers.",
          see: "The arena becomes two platforms with glowing wells",
          detail:
            "Step on a well to float before crossing the central gap. Towers require you to be grounded: use the other well to land before taking your assigned tower.",
          cues: ["sequence"],
          castActionIds: [41000],
          castBar: {
            abilityName: "Laws of Earth",
            sourceIds: ["icy-veins", "console-games-wiki", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "bossmod"],
          },
        },
        {
          id: "weighty-blow-line-of-sight",
          type: "mechanic",
          placement: "support",
          mechanicName: "Weighty Blow",
          command: "Get grounded and hide behind a meteor.",
          see: "Weighty Blow casts after meteor boulders land",
          detail:
            "The targeted strike is lethal if it has a clear line to you. Use one of the surviving boulders as line-of-sight cover; do not remain floating.",
          cues: ["sequence"],
          castActionIds: [41011],
          castBar: {
            abilityName: "Weighty Blow",
            sourceIds: ["icy-veins", "console-games-wiki", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "bossmod"],
          },
        },
        {
          id: "absolute-authority-markers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Absolute Authority",
          command: "Bait along the edge, then resolve your marker.",
          see: "Absolute Authority casts; repeated circles begin baiting",
          detail:
            "Keep moving the puddles together along the wall. Afterwards, resolve the assigned flare or stack, pair for the red-arrow enumeration, then use knockback immunity or position for the north-to-south push.",
          cues: ["spread", "stack"],
          castActionIds: [41025],
          castBar: {
            abilityName: "Absolute Authority",
            sourceIds: ["icy-veins", "console-games-wiki", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["icy-veins", "console-games-wiki", "bossmod"],
          },
        },
        {
          id: "laws-of-ice-move-and-single-file-bridges",
          type: "mechanic",
          placement: "support",
          mechanicName: "Laws of Ice",
          command: "Keep moving; cross each ice bridge alone.",
          see: "Laws of Ice applies the Freezing Up timer",
          detail:
            "Move as the timer expires or Deep Freeze prevents the next mechanic. Each narrow bridge breaks when more than one player crosses it, so use them one at a time.",
          cues: ["sequence"],
          castActionIds: [41013, 41014],
          castBar: {
            abilityName: "Laws of Ice",
            sourceIds: ["icy-veins", "console-games-wiki", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "bossmod"],
          },
        },
        {
          id: "radical-shift-platform-and-spread",
          type: "mechanic",
          placement: "support",
          mechanicName: "Radical Shift",
          command: "Take the indicated platform, then spread.",
          see: "The background rotates clockwise or counterclockwise behind her",
          detail:
            "Follow the indicated platform change. The hit is followed by large personal spreads, so arrive separated and well mitigated.",
          cues: ["spread", "sequence"],
          castActionIds: [41039, 41040],
          castBar: {
            abilityName: "Radical Shift",
            sourceIds: ["mmogah", "console-games-wiki", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["mmogah", "console-games-wiki", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "official",
      title: "Eorzea Database: The Minstrel's Ballad: Sphene's Burden",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/aa6e7d00035/",
      kind: "official",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "Sphene's Burden Extreme Trial Guide",
      url: "https://www.icy-veins.com/ffxiv/sphenes-burden-extreme-trial-guide",
      kind: "article",
      author: "Tor",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "console-games-wiki",
      title: "The Minstrel's Ballad: Sphene's Burden",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Minstrel%27s_Ballad%3A_Sphene%27s_Burden",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "mmogah",
      title: "FFXIV Patch 7.1: Minstrel's Ballad: Sphene's Burden Trial Guide",
      url: "https://www.mmogah.com/news/ffxiv/ffxiv-patch-71-minstrels-ballad-sphenes-burden-trial-guide",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod Ex3Sphene encounter module",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Dawntrail/Extreme/Ex3Sphene",
      kind: "code",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV datamining English ContentFinderCondition, BNpcName, and Action sheets",
      url: "https://github.com/xivdev/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} satisfies EncounterGuide;
