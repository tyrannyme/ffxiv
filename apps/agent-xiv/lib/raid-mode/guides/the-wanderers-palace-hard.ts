import type { EncounterGuide } from "../types";

/**
 * Covers CFC 30, The Wanderer's Palace (Hard). Boss target identities come from current English
 * game data; objective rows and live cast-bar presentation still need in-game verification.
 */
export const THE_WANDERERS_PALACE_HARD_GUIDE = {
  schemaVersion: 3,
  id: "the-wanderers-palace-hard-en-generated-1",
  dutyId: "cfc:30",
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
      id: "frumious-koheel-ja",
      order: 10,
      kind: "boss",
      name: "Frumious Koheel Ja",
      bossNameId: 3091,
      watch: {
        enterWhen: [{ type: "target", names: ["Frumious Koheel Ja"], nameIds: [3091] }],
      },
      cards: [
        {
          id: "koheel-ja-sacred-spears",
          type: "lead",
          placement: "lead",
          mechanicName: "Sacred Spears",
          command: "Swap to Sacred Spears and destroy them immediately.",
          see: "A targetable burning spear lands in the arena",
          detail:
            "Each living spear adds stacking party-wide burn pressure. Return to the boss once every spear is gone.",
          cues: ["adds", "poison"],
          roleNotes: {
            healer: "Expect mounting party damage while a spear remains alive.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "gameskinny"],
          },
        },
      ],
    },
    {
      id: "slithy-zolool-ja",
      order: 20,
      kind: "boss",
      name: "Slithy Zolool Ja",
      bossNameId: 3093,
      watch: {
        enterWhen: [{ type: "target", names: ["Slithy Zolool Ja"], nameIds: [3093] }],
      },
      cards: [
        {
          id: "zolool-ja-random-totems",
          type: "lead",
          placement: "lead",
          mechanicName: "Randomized totems",
          command: "Learn the totems; avoid Fire Resistance Down.",
          see: "Colored totems appear around the arena",
          detail:
            "Colors are randomized per instance. Use early totems to identify them: DPS can take Damage Up, while Toad and Heavy are harmful except when a toad needs its cleansing totem. Do not let one player stack the fire debuff.",
          cues: ["sequence"],
          roleNotes: {
            healer: "Watch fire-vulnerable players when the boss targets them with fire.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "eorzean-tavern"],
          },
        },
      ],
    },
    {
      id: "manxome-molaa-ja-ja",
      order: 30,
      kind: "boss",
      name: "Manxome Molaa Ja Ja",
      bossNameId: 3095,
      watch: {
        enterWhen: [{ type: "target", names: ["Manxome Molaa Ja Ja"], nameIds: [3095] }],
      },
      cards: [
        {
          id: "molaa-ja-ja-soul-douse",
          type: "lead",
          placement: "lead",
          mechanicName: "Soul Douse",
          command: "Face away; heal Doom targets to full.",
          see: "Manxome Molaa Ja Ja begins casting Soul Douse",
          detail:
            "Looking at the boss can apply Doom. If it lands, direct healing to full HP removes it before the countdown kills the target.",
          cues: ["sequence"],
          castActionIds: [3230],
          castBar: {
            abilityName: "Soul Douse",
            sourceIds: ["ffxivinfo", "cgwiki", "game-data"],
          },
          roleNotes: {
            healer: "Prioritize a Doom target until they reach full HP.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "eorzean-tavern", "game-data"],
          },
        },
        {
          id: "molaa-ja-ja-sacred-idol",
          type: "mechanic",
          placement: "support",
          mechanicName: "Sacred Idol",
          command: "Kill the tethered Sacred Idol immediately.",
          see: "A Sacred Idol appears with a tether to Manxome",
          detail:
            "The tether keeps the boss empowered even after he leaves a banner zone. Sacred Standards without a tether can instead be handled by moving the boss away.",
          cues: ["adds"],
          roleNotes: {
            tank: "Keep Manxome out of Sacred Standard circles while the party kills the Idol.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "eorzean-tavern", "gameskinny"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Wanderer's Palace (Hard)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Wanderer%27s_Palace_%28Hard%29",
      kind: "wiki",
      revision: "current page retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxivinfo",
      title: "The Wanderer's Palace (Hard) Dungeon",
      url: "https://www.ffxivinfo.com/dungeons/the-wanderers-palace-hard",
      kind: "article",
      author: "Xenor",
      revision: "current page retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "Wanderer's Palace (Hard) Guide – Boss Mechanics & Strategy",
      url: "https://eorzeantavern.com/the-wanderers-palace-hard/",
      kind: "article",
      revision: "current page retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gameskinny",
      title: "FFXIV: The Wanderer's Palace (Hard) Dungeon Guide",
      url: "https://www.gameskinny.com/tips/ffxiv-the-wanderers-palace-hard-dungeon-guide/",
      kind: "article",
      author: "GabrielKross",
      revision: "2015-01-22 legacy guide retrieved 2026-08-09",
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
