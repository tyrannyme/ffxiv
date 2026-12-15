import type { EncounterGuide } from "../types";

/**
 * Identity and action names are verified against local game data; mechanic priority is synthesized
 * from independent current guide references.
 */
export const THE_SECOND_COIL_OF_BAHAMUT_TURN_2_GUIDE = {
  schemaVersion: 3,
  id: "the-second-coil-of-bahamut-turn-2-en-generated-1",
  dutyId: "cfc:99",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
    prepSectionId: "unsynced",
  },
  sections: [
    {
      id: "unsynced",
      order: 1,
      kind: "prep",
      name: "Unsynced shortcut",
      cards: [
        {
          id: "unsynced-burn",
          type: "duty-note",
          placement: "reference",
          when: "Entering with Undersized Party enabled",
          severity: "useful",
          command: "Burn Melusine; only solve mechanics that actually appear.",
          detail:
            "This shortcut is intentionally separate from the synced plan below. An overleveled party can skip later thresholds, but do not assume a skipped mechanic if the fight is taking longer than expected.",
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki"],
          },
        },
      ],
    },
    {
      id: "melusine",
      order: 10,
      kind: "boss",
      name: "Melusine — synced plan",
      bossNameId: 2610,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Melusine"],
            nameIds: [2610],
          },
        ],
      },
      cards: [
        {
          id: "melusine-cursed-voice",
          type: "lead",
          placement: "lead",
          mechanicName: "Cursed Voice → Renaud",
          command: "Aim your Voice away; petrify one Renaud safely.",
          see: "Your Cursed Voice countdown appears",
          detail:
            "The expiring debuff fires a cone from you. Never hit the party, Melusine, or a lamia: the latter gain permanent Damage Up. Keep a Renaud petrified for Shriek, then never damage it while it is Stone Cursed.",
          cues: ["cleave", "adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxiv-info", "game-data"],
          },
        },
        {
          id: "melusine-cursed-shriek",
          type: "mechanic",
          placement: "support",
          mechanicName: "Cursed Shriek",
          command: "Stand behind the stone Renaud, outside its hitbox.",
          see: "Your Cursed Shriek countdown appears after 80%",
          detail:
            "Shriek petrifies through the arena unless the stone Renaud blocks line of sight. Leave a small gap from its target circle; standing inside it does not block the effect. The party should also avoid the Shriek line.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxiv-info", "game-data"],
          },
        },
        {
          id: "melusine-later-adds-and-rings",
          type: "mechanic",
          placement: "support",
          mechanicName: "Later adds and Discipline",
          command: "Kill adds quickly; leave a purple ring before it bursts.",
          see: "Deathdancers, then four Fatedealers and a purple floor ring appear",
          detail:
            "At 80%, tanks turn Deathdancers to a wall and DPS burn them. At 60%, kill the stationary Fatedealers promptly; their combined attacks climb quickly. A purple Discipline ring is safe to cross before its delayed burst, but do not remain in it.",
          cues: ["adds", "poison"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxiv-info"],
          },
        },
        {
          id: "melusine-petrifaction-and-venom",
          type: "mechanic",
          placement: "support",
          mechanicName: "Petrifaction / Allagan Venom",
          command: "Turn away from Petrifaction; Esuna Allagan Venom.",
          see: "The Prosector, then Melusine, casts Petrifaction",
          detail:
            "The Lamia Prosector begins at 35%; kill it quickly. Its death gives Melusine the gaze. Healers remove Allagan Venom promptly because its damage continues on the entire party until cleansed.",
          cues: ["poison", "tankbuster"],
          castActionIds: [1969],
          castBar: {
            abilityName: "Petrifaction",
            sourceIds: ["cgwiki", "game-data"],
          },
          roleNotes: {
            healer: "Esuna the Venom target promptly while keeping gaze victims covered.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxiv-info", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV datamining: Content Finder, BNpcName, and Action sheets",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Second Coil of Bahamut - Turn 2",
      url: "https://ffxiv.consolegameswiki.com/mediawiki/index.php?title=The_Second_Coil_of_Bahamut_-_Turn_2&oldid=1467197",
      kind: "wiki",
      revision: "oldid 1467197",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxiv-info",
      title: "Second Coil of Bahamut Turn 2 Raid",
      url: "https://www.ffxivinfo.com/raids/second-coil-of-bahamut-turn2",
      kind: "article",
      author: "Xenor",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
