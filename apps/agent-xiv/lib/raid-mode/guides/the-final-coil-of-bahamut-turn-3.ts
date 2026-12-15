import type { EncounterGuide } from "../types";

/**
 * Covers The Final Coil of Bahamut - Turn 3. Phoenix's target identity is verified locally. Cast
 * action IDs, Duty Information objectives, and arena orientation remain unverified in a live
 * synced duty.
 */
export const THE_FINAL_COIL_OF_BAHAMUT_TURN_3_GUIDE = {
  schemaVersion: 3,
  id: "the-final-coil-of-bahamut-turn-3-en-generated-1",
  dutyId: "cfc:109",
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
      id: "phoenix",
      order: 10,
      kind: "boss",
      name: "Phoenix",
      bossNameId: 3204,
      watch: {
        enterWhen: [{ type: "target", names: ["Phoenix"], nameIds: [3204] }],
      },
      cards: [
        {
          id: "bennu-rebirth-separate",
          type: "lead",
          placement: "lead",
          mechanicName: "Bennu rebirth",
          command: "Kill Bennu twice; keep living birds from every corpse.",
          see: "Phoenix becomes untargetable and casts Flames of Rebirth",
          detail:
            "The phase is a race against escalating raid damage. Each Flames of Rebirth revives dead Bennu, and a revive buffs nearby living birds. Move a living Bennu clear before its corpse revives, then finish the revived bird; touching Phoenix's flame ring is fatal.",
          cues: ["adds", "raidwide"],
          castBar: {
            abilityName: "Flames of Rebirth",
            sourceIds: ["console-games-wiki", "ffxiv-guild"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-guild"],
          },
        },
        {
          id: "blackfire-whitefire-cleanup",
          type: "mechanic",
          placement: "support",
          mechanicName: "Blackfire → Whitefire",
          command: "Drop Blackfires far apart, then hit each with Whitefire.",
          see: "Blackfire markers appear, followed by Whitefire spread circles",
          detail:
            "Keep the three Blackfires separated and do not step on one: close or untouched fires repeatedly explode and can wipe the party. Use the following Whitefire circles to weaken the nearby fires, then destroy them promptly.",
          cues: ["spread", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-guild"],
          },
        },
        {
          id: "bluefire-redfire-intercept",
          type: "mechanic",
          placement: "support",
          mechanicName: "Bluefire → Redfire",
          command: "Place Bluefire away, then intercept the Redfire orb with it.",
          see: "A player receives the blue-white fire marker, then an orb tethers to a player",
          detail:
            "Do not place the Bluefire puddle by Phoenix: it must remain available. A designated mobile player takes the puddle's Bluefire debuff after Redfire purges it near the boss, then collides with the tethered orb. An unbuffed collision is a heavy raid hit, DoT, and Phoenix damage stack.",
          cues: ["sequence", "proximity"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki"],
          },
        },
        {
          id: "fountain-rotation",
          type: "mechanic",
          placement: "support",
          mechanicName: "Fountain of Fire",
          command: "Rotate through the fountain; never leave its tether unclaimed.",
          see: "A fiery puddle tethers toward Phoenix",
          detail:
            "Standing in the fountain intercepts its pulses but stacks increasing damage; agree on an order and change players before the stacks become lethal. If nobody intercepts it, Phoenix gains Rise of the Phoenix stacks. During bird lines and tethers, keep their paths away from the party.",
          cues: ["sequence", "lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-guild"],
          },
        },
        {
          id: "synced-expectation",
          type: "duty-note",
          placement: "reference",
          when: "Party settings",
          severity: "useful",
          command: "Unsynced damage may skip later phase mechanics.",
          detail:
            "This guide assumes the level 50, item-level 120 Duty Finder encounter. An Undersized Party can overpower Phoenix before the add, rebirth, and fountain sequences, so it is not a dependable rehearsal for a synced clear.",
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["game-data", "console-games-wiki"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "console-games-wiki",
      title: "The Final Coil of Bahamut - Turn 3",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Final_Coil_of_Bahamut_-_Turn_3",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxiv-guild",
      title: "FFXIV T12: Phoenix Strategy Guide (FCoB T3)",
      url: "https://ffxivguild.com/ffxiv-phoenix-turn-12-fcob3-strategy-guide/",
      kind: "community",
      author: "FFXIV Guild",
      revision: "2014-12-12",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, TerritoryType, and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "autoduty-route",
      title: "AutoDuty The Final Coil of Bahamut - Turn 3 route",
      url: "https://github.com/ffxivcode/AutoDuty/blob/master/AutoDuty/Paths/(195)%20The%20Final%20Coil%20of%20Bahamut%20-%20Turn%203.json",
      kind: "code",
      revision: "b0547001a582587ded977d08cb4c54fce7d42df7",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
