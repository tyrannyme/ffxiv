import type { EncounterGuide } from "../types";

/** Reaction-first guide for the synced level 60 Sephirot Extreme trial. */
export const CONTAINMENT_BAY_S1T7_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "containment-bay-s1t7-extreme-en-generated-1",
  dutyId: "cfc:135",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: { mode: "single-boss", prepSectionId: "sync-scope" },
  sections: [
    {
      id: "sync-scope",
      order: 10,
      kind: "prep",
      name: "Before you pull",
      cards: [
        {
          id: "synced-scope",
          type: "duty-note",
          placement: "reference",
          when: "Queueing or entering with level sync",
          severity: "wipe-risk",
          command: "Use this guide for synced Extreme, not normal mode.",
          detail:
            "The synced Extreme has three coordination-heavy phases. An unrestricted party commonly skips them; do not rely on an unsynced clear to teach these assignments.",
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["lodestone", "cgwiki"],
          },
        },
      ],
    },
    {
      id: "sephirot",
      order: 20,
      kind: "boss",
      name: "Sephirot",
      bossNameId: 4776,
      watch: {
        enterWhen: [{ type: "target", names: ["Sephirot"], nameIds: [4776] }],
      },
      cards: [
        {
          id: "force-field-colors",
          type: "lead",
          placement: "lead",
          mechanicName: "Force Field + Gevurah & Chesed",
          command: "Match Magic to green, Might to orange.",
          see: "Force Against Magic/Might debuffs, then green and orange halves",
          detail:
            "This begins the giant phase, after the walls vanish. Green damage is magic and orange damage is physical; the wrong half is lethal or destabilizing.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "mtqcapture-video"],
          },
        },
        {
          id: "fiendish-wail-towers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Fiendish Wail",
          command: "Put a Might player in each tower.",
          see: "East and west towers appear after the color split",
          detail:
            "Empty towers hit the whole party. Once the Force Field debuffs expire, tanks take the assigned towers instead.",
          cues: ["stack"],
          roleNotes: {
            tank: "Assign east or west; take that tower once buffs expire.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "mtqcapture-video"],
          },
        },
        {
          id: "yesod-move",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Yesod",
          command: "Move after the floor flashes.",
          see: "The floor flashes yellow beneath the group",
          detail:
            "Stalagmites strike the locations occupied at the flash. In the giant phase, a bad move can also send you over the open edge.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "mtqcapture-video"],
          },
        },
        {
          id: "storm-of-words-kill",
          type: "mechanic",
          placement: "support",
          mechanicName: "Storm of Words",
          command: "Kill Storm of Words before Revelation resolves.",
          see: "Storm of Words begins casting Revelation",
          detail:
            "Revelation knocks everyone off. When its corpse receives the stack marker, stack on it to be launched over Pillar of Severity's sweep.",
          cues: ["adds", "knockback"],
          castBar: {
            abilityName: "Revelation",
            sourceIds: ["cgwiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "mtqcapture-video"],
          },
        },
        {
          id: "adds-separate-tanks",
          type: "mechanic",
          placement: "support",
          mechanicName: "Cochma and Binah",
          command: "Kill every add before Sephirot's limit break.",
          see: "Sephirot becomes untargetable and adds spawn",
          detail:
            "Separate Cochma from Binah: Cochma gives its tank Magic Vulnerability Up while Binah's Solid Stone is magic. Their deaths also deal unavoidable party damage.",
          cues: ["adds"],
          roleNotes: {
            tank: "One tank holds Cochma; the other holds Binah.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "mtqcapture-video"],
          },
        },
        {
          id: "ain-ratzon-separate",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Ain + Ratzon",
          command: "Keep the purple and green circles apart.",
          see: "One purple circle and six green circles appear as Sephirot faces a player",
          detail:
            "Use the agreed split: purple stays behind Sephirot while green goes out, or purple goes out while green stays central. Keep Ain aimed away from the safe half.",
          cues: ["cleave", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "mtqcapture-video"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: Containment Bay S1T7 (Extreme)",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/e05c982993d/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.55",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Containment Bay S1T7 (Extreme)",
      url: "https://ffxiv.consolegameswiki.com/wiki/Containment_Bay_S1T7_(Extreme)",
      kind: "wiki",
      revision: "oldid 1486343",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "mtqcapture-video",
      title: "MTQcapture: Sephirot Extreme video guide",
      url: "https://www.youtube.com/watch?v=AWsvth8E_Pk",
      kind: "video",
      author: "MTQcapture",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
