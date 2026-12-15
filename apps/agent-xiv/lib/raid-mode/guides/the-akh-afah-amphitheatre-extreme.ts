import type { EncounterGuide } from "../types";

/**
 * Covers CFC 80 only: the level 50 Extreme trial. It intentionally does not cover CFC 79 (Hard) or
 * Shiva (Unreal).
 */
export const THE_AKH_AFAH_AMPHITHEATRE_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "the-akh-afah-amphitheatre-extreme-en-generated-1",
  dutyId: "cfc:80",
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
      id: "shiva",
      order: 10,
      kind: "boss",
      name: "Shiva",
      bossNameId: 2994,
      watch: {
        enterWhen: [{ type: "target", names: ["Shiva"], nameIds: [2994, 9353] }],
      },
      cards: [
        {
          id: "weapon-stance-response",
          type: "mechanic",
          placement: "support",
          mechanicName: "Weapon Stances",
          command: "Match the stance: share Sword; spread Staff.",
          see: "Shiva draws a sword, staff, or bow",
          detail:
            "Assign one tank to Sword and one to Staff, or swap as she changes: their auto-attacks apply opposite resistance-down debuffs. After a weapon stance, she is briefly unarmed before the next change.",
          cues: ["sequence", "tankbuster"],
          roleNotes: {
            tank: "Take the matching Sword or Staff stance before its autos stack too high.",
            healer: "Expect mounting tank damage if a tank stays through the opposite stance.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "akhmorning", "ffxivinfo"],
          },
        },
        {
          id: "icebrand-share-glacier-bash",
          type: "mechanic",
          placement: "support",
          mechanicName: "Sword: Icebrand → Glacier Bash",
          command: "Share Icebrand, then pass through Shiva.",
          see: "Sword stance opens with Icebrand, then Shiva casts Glacier Bash",
          detail:
            "Icebrand is a shared frontal hit: the active tank turns Shiva to the party only long enough to split it, then faces her away. The tank baits Glacier Bash away and runs through her during its cast to avoid the stun.",
          cues: ["stack", "cleave"],
          castActionIds: [2454, 2465],
          castBar: {
            abilityName: "Glacier Bash",
            sourceIds: ["cgwiki", "akhmorning", "game-data"],
          },
          roleNotes: {
            tank: "Turn back out after Icebrand; cross through Shiva for Glacier Bash.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "akhmorning", "ffxivinfo", "game-data"],
          },
        },
        {
          id: "hailstorm-spread",
          type: "mechanic",
          placement: "support",
          mechanicName: "Staff: Hailstorm",
          command: "Spread before Hailstorm resolves.",
          see: "Staff stance begins and ice markers appear over players",
          detail:
            "Do not overlap the marked circles. Hailstorm can arrive alongside Icicle Impact, so use the assigned safe space rather than waiting for the markers to resolve.",
          cues: ["spread"],
          castActionIds: [2455],
          castBar: {
            abilityName: "Hailstorm",
            sourceIds: ["ffxivinfo", "akhmorning", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "akhmorning", "ffxivinfo", "game-data"],
          },
        },
        {
          id: "ice-soldiers-diamond-dust",
          type: "lead",
          placement: "lead",
          mechanicName: "Ice Soldiers → Diamond Dust",
          command: "Gather and kill all four soldiers before Diamond Dust.",
          see: "Four Ice Soldiers appear while Shiva enters Sword stance",
          detail:
            "This is a 60-second add check. Group the soldiers for party damage while still handling Shiva's Sword attacks; remaining soldiers when she leaves cause Diamond Dust to wipe the party. Heal the transition after they die.",
          cues: ["adds", "raidwide"],
          roleNotes: {
            tank: "One tank groups the Soldiers; the Sword tank keeps Shiva controlled.",
            healer: "Plan recovery for the surviving Diamond Dust transition.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "akhmorning", "ffxivinfo"],
          },
        },
        {
          id: "bow-glass-dance-avalanche",
          type: "mechanic",
          placement: "support",
          mechanicName: "Bow: Glass Dance → Avalanche",
          command: "Get behind Shiva; marked player baits Avalanche.",
          see: "Shiva draws a bow, then a player receives a blue arrow",
          detail:
            "Glass Dance covers all but directly behind Shiva. For Avalanche, keep everyone clear of the marked player; they stand directly behind Shiva so the knockback goes away from an arena wall. A wall freezes the player in an Ice Boulder.",
          cues: ["knockback", "lane"],
          castActionIds: [3039, 3040],
          roleNotes: {
            tank: "Keep Shiva positioned so the marked player can be knocked away from a wall.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "akhmorning", "ffxivinfo"],
          },
        },
        {
          id: "permafrost-thin-ice",
          type: "mechanic",
          placement: "support",
          mechanicName: "Permafrost: Thin Ice",
          command: "Stop moving until Thin Ice ends.",
          see: "The floor freezes and you gain Thin Ice",
          detail:
            "Any movement makes you slide uncontrollably. Finish required movement before the floor freezes, then stay still while continuing to attack; sliding into the frozen arena edge traps you in an Ice Boulder that allies must destroy.",
          cues: ["push"],
          castActionIds: [2457],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "akhmorning", "ffxivinfo", "game-data"],
          },
        },
        {
          id: "icicle-impact-order",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Icicle Impact",
          command: "Read the first circles, then move to the opposite set.",
          see: "Icicle circles land in cardinal or intercardinal positions",
          detail:
            "For the two-wave pattern before Sword or Staff, the second wave covers the opposite cardinal/intercardinal set and the center. Before Bow, nine circles resolve in order: wait beside the first outer circle, then move into the center after its impact. Use assigned safe spots whenever Hailstorm follows.",
          cues: ["sequence"],
          castActionIds: [2462],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["ffxivinfo", "akhmorning", "cgwiki"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Akh Afah Amphitheatre (Extreme)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Akh_Afah_Amphitheatre_(Extreme)",
      kind: "wiki",
      revision: "oldid 1439229",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "akhmorning",
      title: "Shiva (Unreal) — mechanics unchanged from the original Extreme",
      url: "https://www.akhmorning.com/raids/shiva-unreal/",
      kind: "article",
      author: "AkhMorning",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxivinfo",
      title: "Shiva (Extreme) Trial",
      url: "https://www.ffxivinfo.com/trials/shiva-extreme",
      kind: "article",
      author: "FFXIV Info",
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
