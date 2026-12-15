import type { EncounterGuide } from "../types";

/**
 * Covers CFC 93. It preserves the intended synced mechanics while leaving route objective indexes
 * and arena geometry for live verification.
 */
export const THE_BINDING_COIL_OF_BAHAMUT_TURN_1_GUIDE = {
  schemaVersion: 3,
  id: "the-binding-coil-of-bahamut-turn-1-en-generated-1",
  dutyId: "cfc:93",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "sequence",
    prepSectionId: "exploratory-site",
  },
  sections: [
    {
      id: "exploratory-site",
      order: 10,
      kind: "prep",
      name: "Exploratory Site",
      cards: [
        {
          id: "aetherial-fields-golems",
          type: "duty-note",
          placement: "lead",
          when: "Aetherial fields block the route after ADS",
          severity: "important",
          command: "Kill the Dark Matter Golems to open the fields.",
          see: "An aetherial field blocks the path to Caduceus",
          detail:
            "The route's two fields are progression gates. Clear the required golems rather than trying to run past the packs.",
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "ffwiki"],
          },
        },
      ],
    },
    {
      id: "ads",
      order: 20,
      kind: "boss",
      name: "ADS",
      bossNameId: 1459,
      watch: {
        enterWhen: [{ type: "target", names: ["ADS"], nameIds: [1459] }],
      },
      cards: [
        {
          id: "high-voltage-interrupt",
          type: "lead",
          placement: "lead",
          mechanicName: "High Voltage",
          command: "Interrupt High Voltage every time.",
          see: "ADS begins casting High Voltage",
          detail:
            "A completed cast hits the party with Paralysis. Coordinate two interrupters because ADS casts it more often than a single interrupt recovers.",
          cues: ["raidwide"],
          castActionIds: [1447],
          castBar: {
            abilityName: "High Voltage",
            sourceIds: ["cgwiki", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "bossmod", "game-data"],
          },
        },
        {
          id: "nodes-away-from-ads",
          type: "mechanic",
          placement: "support",
          mechanicName: "Attack, Defense, or Patrol Node",
          command: "Off-tank: keep Nodes away from ADS.",
          see: "A Node appears at the south entrance of ADS's room",
          detail:
            "Do not let a Node reach ADS: it is absorbed, heals ADS, and grants Damage Up. If the party cannot burn ADS before the timer, kill or control the Nodes as assigned.",
          cues: ["adds"],
          roleNotes: {
            tank: "Pick up each Node and hold it away from ADS while the party finishes the boss.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "bossmod"],
          },
        },
        {
          id: "ads-enrage",
          type: "mechanic",
          placement: "reference",
          mechanicName: "ADS timer",
          command: "Finish ADS before its self-destruct timer expires.",
          see: "ADS remains alive as the room's click timer runs down",
          detail:
            "After roughly four minutes, ADS begins its wipe sequence. Do not trade the boss kill for unnecessary Node damage late in the fight.",
          cues: ["raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "gamerescape", "bossmod"],
          },
        },
      ],
    },
    {
      id: "caduceus",
      order: 30,
      kind: "boss",
      name: "Caduceus",
      bossNameId: 1466,
      watch: {
        enterWhen: [{ type: "target", names: ["Caduceus"], nameIds: [1466] }],
      },
      cards: [
        {
          id: "steel-scales-feed-slime",
          type: "lead",
          placement: "lead",
          mechanicName: "Steel Scales and Dark Matter Slime",
          command: "Feed one weakened slime to Caduceus.",
          see: "Floor platforms glow after Caduceus gains Steel Scales",
          detail:
            "Have only the assigned player spawn one slime, keep its target close so it cannot explode, then lower it without killing it before feeding it from Caduceus's side. Devouring it removes one Steel Scales stack but heals Caduceus for the slime's remaining HP.",
          cues: ["adds", "sequence"],
          roleNotes: {
            tank: "Keep Caduceus facing away and leave a side route for the slime handler.",
            ranged:
              "If assigned, stand on a glowing platform, keep your slime close, and bring it in only after it is weakened.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "ffxivguild", "tales", "bossmod"],
          },
        },
        {
          id: "slime-rupture-wipe",
          type: "mechanic",
          placement: "support",
          mechanicName: "Dark Matter Slime distance",
          command: "Stay close to your slime; never let it rupture.",
          see: "A Dark Matter Slime fixates the player who spawned it",
          detail:
            "Slimes ignore enmity and follow their spawner. Pulling one too far away causes its large explosion, which can kill nearby players and turn a missed feed into a wipe.",
          cues: ["adds", "proximity"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivguild", "tales", "bossmod"],
          },
        },
        {
          id: "split-separate-and-balance",
          type: "mechanic",
          placement: "support",
          mechanicName: "Split",
          command: "Separate the snakes; finish both together.",
          see: "At about two-thirds HP, Caduceus divides into two",
          detail:
            "The off-tank provokes one copy and takes it to the opposite side. Keep the pair apart or they merge into an enraged Caduceus; balance damage so neither copy dies far ahead of the other.",
          cues: ["adds", "tankbuster"],
          roleNotes: {
            tank: "Provoke the new copy immediately and establish a separate position away from the original.",
            healer: "Split healing coverage between both tanks once Caduceus divides.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "ffxivguild", "tales", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: The Binding Coil of Bahamut - Turn 1",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/fade6531524/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.51",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Binding Coil of Bahamut - Turn 1",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Binding_Coil_of_Bahamut_-_Turn_1",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffwiki",
      title: "The Binding Coil of Bahamut - Turn 1",
      url: "https://finalfantasy.fandom.com/wiki/The_Binding_Coil_of_Bahamut_-_Turn_1",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamerescape",
      title: "The Binding Coil of Bahamut - Turn 1",
      url: "https://ffxiv.gamerescape.com/wiki/The_Binding_Coil_of_Bahamut_-_Turn_1",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxivinfo",
      title: "Binding Coil of Bahamut Turn 1 Raid",
      url: "https://www.ffxivinfo.com/raids/binding-coil-of-bahamut-turn1",
      kind: "article",
      author: "Xenor",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxivguild",
      title: "FFXIV Caduceus Strategy Guide (Coils Turn 1)",
      url: "https://ffxivguild.com/ff14-caduceus-guide-binding-coils-of-bahamut-turn-1/",
      kind: "article",
      author: "FFXIV Guild",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "tales",
      title: "Analysis: Turn 1 Caduceus",
      url: "https://talesofbindingcoil.wordpress.com/2013/10/21/analysis-turn-1-caduceus/",
      kind: "article",
      author: "Tales of Binding Coil",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Binding Coil of Bahamut - Turn 1",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Raid/T01Caduceus",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
