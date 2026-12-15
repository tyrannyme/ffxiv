import type { EncounterGuide } from "../types";

/**
 * Covers the synced, minimum-item-level encounter. The target identity is verified from current
 * game data; mechanic priority and cast presentation still need live-player review.
 */
export const THE_FINAL_COIL_OF_BAHAMUT_TURN_1_GUIDE = {
  schemaVersion: 3,
  id: "the-final-coil-of-bahamut-turn-1-en-generated-1",
  dutyId: "cfc:107",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
    prepSectionId: "sync-scope",
  },
  sections: [
    {
      id: "sync-scope",
      order: 5,
      kind: "prep",
      name: "Synced scope",
      cards: [
        {
          id: "unsynced-skips",
          type: "duty-note",
          placement: "reference",
          when: "Running unsynced",
          severity: "useful",
          command: "Unsynced damage may skip later phase mechanics.",
          detail:
            "The cards below describe the synced encounter. High unsynced damage can skip add phases and later combinations, so do not expect a fixed sequence.",
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-guild"],
          },
        },
      ],
    },
    {
      id: "imdugud",
      order: 10,
      kind: "boss",
      name: "Imdugud",
      bossNameId: 3192,
      watch: {
        enterWhen: [{ type: "target", names: ["Imdugud"], nameIds: [3192] }],
      },
      cards: [
        {
          id: "wild-charge-line",
          type: "lead",
          placement: "lead",
          mechanicName: "Wild Charge",
          command: "Form a line; off-tank takes the front.",
          see: "A blue circle marks a player and lightning appears below Imdugud",
          detail:
            "The marked player moves away from the boss. Players without Vulnerability Up line between them and Imdugud; the off-tank is closest to the boss. Stay out of the Electrocution puddle, and keep the main tank clear for the following frontal cleave.",
          cues: ["line-stack", "tankbuster"],
          roleNotes: {
            tank: "Off-tank, use mitigation at the front. Main tank, keep the boss faced away from the line.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-guild"],
          },
        },
        {
          id: "erratic-blaster-shield",
          type: "mechanic",
          placement: "support",
          mechanicName: "Erratic Blaster",
          command: "Shield the red-marked player before the hit.",
          see: "A red orb and Prey marker appear over a player",
          detail:
            "Prevent the first small hit from dealing damage. Otherwise the follow-up inflicts heavy damage and paralysis, and gives Imdugud Static Charge. More than one player can be marked during add phases.",
          cues: ["poison"],
          roleNotes: {
            healer:
              "Prioritize a barrier on every red-marked player; coordinate targets when two appear.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-guild"],
          },
        },
        {
          id: "electrocharge-add-pairs",
          type: "mechanic",
          placement: "support",
          mechanicName: "Electrocharge adds",
          command: "Split the pairs; kill Daughters before Sons.",
          see: "Imdugud becomes invulnerable and Sons and Daughters appear",
          detail:
            "Each tank keeps one Son and one Daughter apart from the matching pair. Same-type adds that meet gain defensive and damage buffs. Kill a Daughter first, then place the Son's death puddle at the edge.",
          cues: ["adds", "poison"],
          roleNotes: {
            tank: "Take one Son and one Daughter; face their wide cleaves away from the group.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-guild"],
          },
        },
        {
          id: "heat-lightning-spread",
          type: "mechanic",
          placement: "support",
          mechanicName: "Heat Lightning",
          command: "Spread. Vulnerability players skip the next stack.",
          see: "Imdugud begins casting Heat Lightning",
          detail:
            "Three non-main-tank players receive small AoEs and Vulnerability Up. Spread before it resolves; anyone with that debuff stays out of the next Wild Charge or Cyclonic Chaos stack.",
          cues: ["spread", "sequence"],
          castBar: {
            abilityName: "Heat Lightning",
            sourceIds: ["console-games-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-guild"],
          },
        },
        {
          id: "cyclonic-chaos-combinations",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Cyclonic Chaos",
          command: "Stack with the tether target; do not double-hit.",
          see: "An electric tether links Imdugud to a player",
          detail:
            "In the final phase, Cyclonic Chaos always combines with Heat Lightning or Wild Charge. Assign clean players to the tether stack and the others to the paired mechanic; a player hit by Heat Lightning should not also take the tether stack.",
          cues: ["stack", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-guild"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "console-games-wiki",
      title: "The Final Coil of Bahamut - Turn 1",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Final_Coil_of_Bahamut_-_Turn_1",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxiv-guild",
      title: "FFXIV T10: Imdugud Strategy Guide (FCoB T1)",
      url: "https://ffxivguild.com/ffxiv-imdugud-turn-10-fcob1-strategy-guide/",
      kind: "article",
      author: "FFXIV Guild",
      revision: "2014-12-01",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
