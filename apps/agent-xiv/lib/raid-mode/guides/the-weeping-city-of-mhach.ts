import type { EncounterGuide } from "../types";

/**
 * Encounter tracking uses verified BNpcName rows and the published Duty Information order; live
 * bridge behavior and actor-specific action mappings still need checking in the game.
 */
export const THE_WEEPING_CITY_OF_MHACH_GUIDE = {
  schemaVersion: 3,
  id: "the-weeping-city-of-mhach-en-generated-1",
  dutyId: "cfc:168",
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
      id: "arachne-eve",
      order: 10,
      kind: "boss",
      name: "Arachne Eve",
      bossNameId: 4871,
      watch: {
        objectiveIndex: 1,
        enterWhen: [{ type: "target", names: ["Arachne Eve"], nameIds: [4871] }],
      },
      cards: [
        {
          id: "widows-kiss-sticky-web",
          type: "lead",
          placement: "lead",
          mechanicName: "the Widow's Kiss",
          command: "Stand on an outer sticky web.",
          see: "Arachne Eve burrows and the pull toward center begins",
          detail:
            "Place orange-marker webs at the edge beforehand. The center pull kills players not anchored on a web; avoid using a web near the center.",
          cues: ["push"],
          castBar: {
            abilityName: "the Widow's Kiss",
            sourceIds: ["cgwiki-duty", "ravens"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-duty", "ravens", "gamer-escape"],
          },
        },
      ],
    },
    {
      id: "forgall",
      order: 20,
      kind: "boss",
      name: "Forgall",
      bossNameId: 4878,
      watch: {
        objectiveIndex: 3,
        enterWhen: [{ type: "target", names: ["Forgall"], nameIds: [4878] }],
      },
      cards: [
        {
          id: "mega-death-one-zombification",
          type: "lead",
          placement: "lead",
          mechanicName: "Mega Death",
          command: "Take exactly one green puddle before Mega Death.",
          see: "Necropurge puddles appear as Forgall begins Mega Death",
          detail:
            "One Gradual Zombification stack is required to live. Do not take puddles earlier, and stand beside a Poison Mist early when it will become the required puddle.",
          cues: ["poison", "sequence"],
          castBar: {
            abilityName: "Mega Death",
            sourceIds: ["cgwiki-duty", "ravens"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-duty", "ravens", "community-megadeath"],
          },
        },
        {
          id: "succubus-beguiling-mist",
          type: "mechanic",
          placement: "support",
          mechanicName: "Void Call adds",
          command: "Kill Succubus first; stun Beguiling Mist.",
          see: "Summoned Succubus appears and begins Beguiling Mist",
          detail:
            "Beguiling Mist mind-controls players toward death. Kill Haagenti next and look away from its Mortal Ray.",
          cues: ["adds"],
          castBar: {
            abilityName: "Beguiling Mist",
            sourceIds: ["cgwiki-duty", "ravens"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-duty", "ravens"],
          },
        },
      ],
    },
    {
      id: "headstone",
      order: 25,
      kind: "note",
      name: "Headstone",
      cards: [
        {
          id: "flaring-epigraph-shield",
          type: "duty-note",
          placement: "lead",
          when: "Flaring Epigraph",
          severity: "wipe-risk",
          command: "Stand on a lit circle, then get inside its shield.",
          see: "Headstone begins Flaring Epigraph and red circles light up",
          detail:
            "All three circles must be occupied to form the center shield. Everyone must enter it before the blast.",
          cues: ["raidwide", "sequence"],
          castBar: {
            abilityName: "Flaring Epigraph",
            sourceIds: ["cgwiki-duty", "ravens"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-duty", "ravens"],
          },
        },
      ],
    },
    {
      id: "ozma",
      order: 30,
      kind: "boss",
      name: "Ozma",
      bossNameId: 4896,
      watch: {
        objectiveIndex: 5,
        enterWhen: [{ type: "target", names: ["Ozma"], nameIds: [4896] }],
      },
      cards: [
        {
          id: "black-hole-platforms",
          type: "lead",
          placement: "lead",
          mechanicName: "Black Hole",
          command: "Keep one player on your platform circle; kill Echo.",
          see: "Black Hole sends each alliance to a separate platform",
          detail:
            "An unoccupied circle locks the other alliances. Kill the Singularity Echo and adds, then destroy Ozmashade before Doomsday wipes the raid.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-duty", "ravens"],
          },
        },
        {
          id: "pyramid-acceleration-bomb",
          type: "mechanic",
          placement: "support",
          mechanicName: "Pyramid form",
          command: "Move to the ring; sheathe and stop at the die countdown.",
          see: "Ozma becomes a pyramid, then a die marker counts down",
          detail:
            "Leave the rectangular platform for the opening line attack. At Acceleration Bomb's resolution, movement, actions, and auto-attacks can be lethal.",
          cues: ["lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-duty", "ravens"],
          },
        },
        {
          id: "cube-flare-star",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Cube form",
          command: "Stack close; tanks take lasers away from party.",
          see: "Ozma becomes a cube",
          detail:
            "Get inside the ring for the opening donut, then tanks separate for laser cleaves and soak Ozmaspheres away from others.",
          cues: ["donut", "cleave"],
          roleNotes: {
            tank: "Soak Ozmaspheres away from players and point lasers away from the group.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-duty", "ravens", "community-ozma"],
          },
        },
      ],
    },
    {
      id: "calofisteri",
      order: 40,
      kind: "boss",
      name: "Calofisteri",
      bossNameId: 4897,
      watch: {
        objectiveIndex: 6,
        enterWhen: [{ type: "target", names: ["Calofisteri"], nameIds: [4897] }],
      },
      cards: [
        {
          id: "entanglement-free-players",
          type: "lead",
          placement: "lead",
          mechanicName: "Entanglement",
          command: "Kill Entanglement before Garrote finishes.",
          see: "An Extension traps players in tentacles",
          detail:
            "Trapped players die if the tentacle's Garrote resolves. Avoid the Extension circles before they spawn.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-duty", "ravens"],
          },
        },
        {
          id: "bijous-small-first",
          type: "mechanic",
          placement: "support",
          mechanicName: "Bijous",
          command: "Kill small Bijous before Grand Bijous.",
          see: "Calofisteri draws power from her jewel and Bijous spawn",
          detail:
            "Small Bijous finish Energize first; every completed cast strengthens the following Dancing Mad raidwide.",
          cues: ["adds", "raidwide"],
          castBar: {
            abilityName: "Energize",
            sourceIds: ["cgwiki-duty", "ravens"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-duty", "ravens"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: The Weeping City of Mhach",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/b0a1515fd3d?order=2",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.51",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "local-game-data",
      title: "Local FFXIV game sheets: CFC 168 and Mhach BNpcName rows",
      url: "https://v2.xivapi.com/api/sheet/ContentFinderCondition/168?fields=Name%2CImage%2CTerritoryType%2CContentType%2CClassJobLevelRequired%2CItemLevelRequired&language=en",
      kind: "game-data",
      revision: "ffxiv-datamining 76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki-duty",
      title: "The Weeping City of Mhach",
      url: "https://ffxiv.consolegameswiki.com/wiki/Weeping_City_of_Mhach",
      kind: "wiki",
      revision: "current page",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ravens",
      title: "Weeping City of Mhach, The",
      url: "https://ravensreminders.com/tldrguide/weeping-city-of-mhach-the/",
      kind: "article",
      author: "Raven's Reminders",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-escape",
      title: "The Weeping City of Mhach",
      url: "https://ffxiv.gamerescape.com/wiki/The_Weeping_City_of_Mhach",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "community-megadeath",
      title: "Mechanics in this game that someone always messes up",
      url: "https://www.reddit.com/r/ffxiv/comments/13lrvlt/mechanics_in_this_game_that_someone_always_messes/",
      kind: "community",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "community-ozma",
      title: "wiping city woes",
      url: "https://www.reddit.com/r/TalesFromDF/comments/jvkcwf/wiping_city_woes/",
      kind: "community",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
