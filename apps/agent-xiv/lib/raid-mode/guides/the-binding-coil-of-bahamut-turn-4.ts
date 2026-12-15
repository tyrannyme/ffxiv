import type { EncounterGuide } from "../types";

/**
 * This is a six-wave add gauntlet rather than a conventional boss; target names are defensive
 * fallbacks because no exact BNpcName identity was recovered from the authoring packet.
 */
export const THE_BINDING_COIL_OF_BAHAMUT_TURN_4_GUIDE = {
  schemaVersion: 3,
  id: "the-binding-coil-of-bahamut-turn-4-en-generated-1",
  dutyId: "cfc:96",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "phased-single-boss",
    prepSectionId: "run-mode",
  },
  sections: [
    {
      id: "run-mode",
      order: 1,
      kind: "prep",
      name: "Run mode",
      cards: [
        {
          id: "run-mode-sync",
          type: "duty-note",
          placement: "lead",
          when: "Before activating the terminal",
          severity: "important",
          command: "Synced: clear each wave before the next arrives.",
          see: "New clockwork adds land while earlier adds are still alive",
          detail:
            "The six waves are timed and can overlap in a synced run. An unrestricted party will usually burn through the waves before the later mechanics matter; this guide's priorities are for synced or minimum-item-level play.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "lodestone-guide", "bossmod"],
          },
        },
      ],
    },
    {
      id: "clockwork-brigade",
      order: 10,
      kind: "boss",
      name: "Clockwork Brigade",
      watch: {
        enterWhen: [
          {
            type: "target",
            names: [
              "Clockwork Bug",
              "Clockwork Soldier",
              "Clockwork Knight",
              "Clockwork Dreadnaught",
              "Spinner-rook",
            ],
          },
        ],
        phases: [
          {
            id: "dreadnaught-waves",
            order: 1,
            name: "Dreadnaught waves",
            enterWhen: [{ type: "target", names: ["Clockwork Dreadnaught"] }],
          },
          {
            id: "rook-waves",
            order: 2,
            name: "Spinner-rook waves",
            enterWhen: [{ type: "target", names: ["Spinner-rook"] }],
          },
        ],
      },
      cards: [
        {
          id: "spinner-rook-pox",
          type: "lead",
          placement: "lead",
          mechanicName: "Pox",
          command: "Run through the rook to make Pox miss.",
          see: "A Spinner-rook begins the 3-second Pox cast on its target",
          detail:
            "Pox is an untelegraphed frontal attack that reduces maximum HP and can stack. Move behind the rook before its cast finishes; kill Spinner-rooks early when they arrive with bugs.",
          cues: ["cleave", "adds"],
          castActionIds: [1237],
          castBar: {
            abilityName: "Pox",
            sourceIds: ["bossmod", "lodestone-guide", "tales"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["bossmod", "lodestone-guide", "tales"],
          },
        },
        {
          id: "dreadnaught-bot-retrieval",
          type: "mechanic",
          placement: "support",
          mechanicName: "Bug consumption",
          command: "Kill or pull bugs clear of the Dreadnaught.",
          see: "Clockwork Bugs reach a Clockwork Dreadnaught",
          detail:
            "A Dreadnaught can consume a nearby bug, restoring health and gaining damage. Keep its frontal Rotoswipe away from the party while removing bugs; this is a synced-run danger and normally disappears in an unsynced burn.",
          cues: ["adds", "cleave"],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["bossmod", "lodestone-guide", "tales"],
          },
        },
        {
          id: "clockwork-knight-reflect",
          type: "mechanic",
          placement: "support",
          mechanicName: "Magic reflection",
          command: "Stop direct-cast magic on Clockwork Knights.",
          see: "Your direct spell targets a Clockwork Knight",
          detail:
            "A Knight's magic barrier reflects direct magical attacks. Switch targets until its barrier breaks or use an attack that does not directly target the Knight; this check is usually skipped by unrestricted damage.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["lodestone-guide", "tales", "square-forum"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Binding Coil of Bahamut - Turn 4",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Binding_Coil_of_Bahamut_-_Turn_4",
      kind: "wiki",
      revision: "retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: T04 Gauntlet",
      url: "https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Raid/T04Gauntlet/T04Gauntlet.cs",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "lodestone-guide",
      title: "Binding Coils of Bahamut - Mechanics of Turn 4 p1",
      url: "https://na.finalfantasyxiv.com/lodestone/character/3779482/blog/479863/",
      kind: "community",
      author: "Denzyne Starweaver",
      revision: "2013-10-16",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "tales",
      title: "Analysis: Turn 4 Elevator Gauntlet",
      url: "https://talesofbindingcoil.wordpress.com/2013/10/24/analysis-turn-4-elevator-gauntlet/",
      kind: "article",
      author: "Tales of Binding Coil",
      revision: "2013-10-24",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "square-forum",
      title: "Egocentric's Guide: Binding Coil of Bahamut - Turn 4",
      url: "https://forum.square-enix.com/ffxiv/threads/106786-Egocentric-s-Guide-Binding-Coil-of-Bahamut-Turn-4",
      kind: "community",
      revision: "2013-10-16",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
