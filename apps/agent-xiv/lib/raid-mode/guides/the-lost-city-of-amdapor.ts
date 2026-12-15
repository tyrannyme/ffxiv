import type { EncounterGuide } from "../types";

/**
 * Current game sheets establish identity and cast visibility; live bridge tracking remains
 * untested.
 */
export const THE_LOST_CITY_OF_AMDAPOR_GUIDE = {
  schemaVersion: 3,
  id: "the-lost-city-of-amdapor-en-generated-1",
  dutyId: "cfc:22",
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
      id: "gremlin-misery",
      order: 1,
      kind: "trash",
      name: "Gremlins",
      cards: [
        {
          id: "comfort-misery",
          type: "duty-note",
          placement: "lead",
          when: "A Gremlin inflicts Misery",
          severity: "useful",
          command: "Use /comfort on the afflicted player.",
          see: "A party member gains Misery after Bad-mouth",
          detail:
            "Stand near the afflicted player, target them, and use the /comfort emote to remove Misery.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-gremlin", "arr-dungeon-quirks"],
          },
        },
      ],
    },
    {
      id: "decaying-gourmand",
      order: 10,
      kind: "boss",
      name: "Decaying Gourmand",
      bossNameId: 2556,
      watch: {
        objectiveIndex: 0,
        enterWhen: [
          {
            type: "target",
            names: ["Decaying Gourmand"],
            nameIds: [2556],
          },
        ],
      },
      cards: [
        {
          id: "free-devoured-player",
          type: "lead",
          placement: "lead",
          mechanicName: "Devour",
          command: "Kill the Voracious Maw immediately.",
          see: "A player is marked Prey, swallowed, and a Maw appears on the boss",
          detail:
            "The swallowed player cannot act and will be killed if the Maw survives too long. Everyone who remains outside should swap to it.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-duty", "ffxivinfo", "eorzea-tavern"],
          },
        },
      ],
    },
    {
      id: "arioch",
      order: 20,
      kind: "boss",
      name: "Arioch",
      bossNameId: 2560,
      watch: {
        objectiveIndex: 1,
        enterWhen: [{ type: "target", names: ["Arioch"], nameIds: [2560] }],
      },
      cards: [
        {
          id: "tank-scale-flakes",
          type: "lead",
          placement: "lead",
          mechanicName: "Scale Flakes",
          command: "Tank take the add's death cone; others step out.",
          see: "A Ranch Wamoura dies and releases a small cone of scales",
          detail:
            "Scale Flakes make Arioch targetable and draw it to whoever has the most stacks. Kill another Wamoura before the tank's stacks expire, but avoid stacking the debuff on the party.",
          cues: ["adds", "cleave"],
          roleNotes: {
            tank: "Stand in each Wamoura death cone so Arioch keeps targeting you.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-duty", "ffxivinfo", "eorzea-tavern"],
          },
        },
      ],
    },
    {
      id: "diabolos",
      order: 30,
      kind: "boss",
      name: "Diabolos",
      bossNameId: 2564,
      watch: {
        objectiveIndex: 2,
        enterWhen: [{ type: "target", names: ["Diabolos"], nameIds: [2564] }],
      },
      cards: [
        {
          id: "ruinous-omen-doors",
          type: "lead",
          placement: "lead",
          mechanicName: "Ruinous Omen",
          command: "Open one matched door early; open its twin late.",
          see: "Door symbols flash at the pull; the long cast begins later",
          detail:
            "Mark one matching pair before the symbols vanish. Open its first door before the cast, then the twin after Ruinous Omen passes halfway so the teleport's Voidbound covers the blast. Each pair is consumed.",
          cues: ["raidwide", "sequence"],
          castActionIds: [1893],
          castBar: {
            abilityName: "Ruinous Omen",
            sourceIds: ["cgwiki-duty", "ffxivinfo", "eorzea-tavern", "xivapi-actions"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-duty", "ffxivinfo", "eorzea-tavern", "xivapi-actions"],
          },
        },
        {
          id: "graviball-away-from-doors",
          type: "mechanic",
          placement: "support",
          mechanicName: "Graviball",
          command: "Drop the orb away from doors and party.",
          see: "Crosshairs mark a player while Diabolos casts Graviball",
          detail:
            "The orb repeatedly detonates when approached and can block the door route with damage and Heavy.",
          cues: ["spread"],
          castActionIds: [1890],
          castBar: {
            abilityName: "Graviball",
            sourceIds: ["cgwiki-duty", "eorzea-tavern", "xivapi-actions"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-duty", "eorzea-tavern", "xivapi-actions"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: The Lost City of Amdapor",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/87d3b951d3d/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.51",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "xivapi-cfc",
      title: "XIVAPI ContentFinderCondition 22",
      url: "https://v2.xivapi.com/api/sheet/ContentFinderCondition/22?fields=Name%2CImage%2CClassJobLevelRequired%2CItemLevelRequired%2CContentType.Name%2CTerritoryType.Name&language=en",
      kind: "game-data",
      revision: "game c3f948214b90e498 / schema cf037c37",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "xivapi-names",
      title: "XIVAPI Lost City BNpcName rows",
      url: "https://v2.xivapi.com/api/sheet/BNpcName?rows=2556%2C2557%2C2560%2C2561%2C2564&fields=Singular&language=en",
      kind: "game-data",
      revision: "game c3f948214b90e498 / schema cf037c37",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "xivapi-actions",
      title: "XIVAPI Lost City Action rows",
      url: "https://v2.xivapi.com/api/sheet/Action?rows=1846%2C1847%2C1849%2C1883%2C1884%2C1890%2C1893%2C1894%2C1895%2C1896%2C1902%2C1903%2C1909&fields=Name%2CCast100ms%2CCastType%2CEffectRange%2CRange%2COmen&language=en",
      kind: "game-data",
      revision: "game c3f948214b90e498 / schema cf037c37",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki-duty",
      title: "The Lost City of Amdapor",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Lost_City_of_Amdapor",
      kind: "wiki",
      revision: "retrieved current page",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki-gremlin",
      title: "Gremlin (Enemy)",
      url: "https://ffxiv.consolegameswiki.com/wiki/Gremlin_(Enemy)",
      kind: "wiki",
      revision: "oldid 1011622",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxivinfo",
      title: "The Lost City of Amdapor Dungeon",
      url: "https://www.ffxivinfo.com/dungeons/the-lost-city-of-amdapor",
      kind: "article",
      author: "Xenor",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzea-tavern",
      title: "Lost City of Amdapor Dungeon Guide",
      url: "https://eorzeantavern.com/dungeons/a-realm-reborn/the-lost-city-of-amdapor/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "arr-dungeon-quirks",
      title: "ARR dungeon mechanics and unique interactions",
      url: "https://www.reddit.com/r/ffxiv/comments/1arev8g/arr_dungeon_mechanics_or_how_arr_dungeons_had_a/",
      kind: "community",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
