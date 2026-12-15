import type { EncounterGuide } from "../types";

/**
 * Covers the first Crystal Tower alliance raid. Tracking identity and the two wipe-cast IDs are
 * verified against current game data/BossMod; visible priority is synthesized from current and
 * modern-play practitioner evidence.
 */
export const LABYRINTH_OF_THE_ANCIENTS_GUIDE = {
  schemaVersion: 3,
  id: "labyrinth-of-the-ancients-en-generated-1",
  dutyId: "cfc:92",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "sequence",
    prepSectionId: "alliance-routing",
  },
  sections: [
    {
      id: "alliance-routing",
      order: 1,
      kind: "prep",
      name: "Alliance routing",
      cards: [
        {
          id: "alliance-routing-wait",
          type: "duty-note",
          placement: "lead",
          when: "The raid divides into three lanes",
          severity: "important",
          command: "Take your alliance's lane. Wait before crossing.",
          see: "A/B/C markers and a purple start line",
          detail:
            "Follow your alliance and its waymark. Crossing early starts the encounter; late players can be teleported into the leftmost lane and leave another lane short-handed.",
          cues: ["lane", "adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "late-party-finder"],
          },
        },
      ],
    },
    {
      id: "bone-dragon",
      order: 10,
      kind: "boss",
      name: "Bone Dragon",
      bossNameId: 706,
      watch: {
        objectiveIndex: 2,
        enterWhen: [{ type: "target", names: ["Bone Dragon"], nameIds: [706] }],
      },
      cards: [
        {
          id: "bone-dragon-raised-ground",
          type: "lead",
          placement: "lead",
          mechanicName: "Poison floor",
          command: "Stay on raised ground when the floor turns toxic.",
          see: "Poison rises around the center and platforms",
          detail:
            "The safe raised shape changes as the fight progresses. Re-check the floor rather than standing in the channels between platforms.",
          cues: ["poison"],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "late-party-finder", "bossmod"],
          },
        },
        {
          id: "bone-dragon-platinals",
          type: "mechanic",
          placement: "support",
          mechanicName: "Platinals",
          command: "Kill skeletons when the dragon collapses.",
          see: "The Bone Dragon falls and Platinals appear",
          detail:
            "Each Platinal that reaches the corpse deals alliance-wide damage. Spread them out and kill them before they converge.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "late-party-finder"],
          },
        },
      ],
    },
    {
      id: "atomos",
      order: 20,
      kind: "boss",
      name: "Atomos",
      bossNameId: 1872,
      watch: {
        objectiveIndex: 3,
        enterWhen: [{ type: "target", names: ["Atomos"], nameIds: [1872] }],
      },
      cards: [
        {
          id: "atomos-rear-pad",
          type: "lead",
          placement: "lead",
          mechanicName: "Alliance platforms",
          command: "Keep four players on your lane's rear pad.",
          see: "Three corridors, each with a glowing pad behind the group",
          detail:
            "The rear pad removes another lane's barrier. If your pad is short, that alliance cannot damage its Atomos. Healers and ranged players are usually best placed to remain on it while the others attack ahead.",
          cues: ["adds", "lane"],
          roleNotes: {
            healer: "Stay on the rear pad and attack or heal at range.",
            ranged: "Help hold the rear pad while attacking at range.",
            caster: "Help hold the rear pad while attacking at range.",
            melee: "Move forward to attack Atomos after four stay behind.",
            tank: "Bring spawned adds back into range of the pad group.",
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "late-party-finder", "bossmod"],
          },
        },
      ],
    },
    {
      id: "thanatos",
      order: 30,
      kind: "boss",
      name: "Thanatos",
      bossNameId: 710,
      watch: {
        objectiveIndex: 4,
        enterWhen: [{ type: "target", names: ["Thanatos"], nameIds: [710] }],
      },
      cards: [
        {
          id: "thanatos-astral-realignment",
          type: "lead",
          placement: "lead",
          mechanicName: "Astral Realignment",
          command: "Buffed: hit Thanatos. Unbuffed: kill adds.",
          see: "Astral Realignment appears on your status bar",
          detail:
            "Only players with Astral Realignment can damage Thanatos. The status rotates between alliances and expires, so re-check it instead of treating boss duty as a fixed assignment. Protect and heal the friendly Magic Pots.",
          cues: ["adds"],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "late-party-finder", "bossmod"],
          },
        },
      ],
    },
    {
      id: "allagan-bomb",
      order: 40,
      kind: "boss",
      name: "Allagan Bomb",
      bossNameId: 1873,
      watch: {
        objectiveIndex: 5,
        enterWhen: [
          {
            type: "target",
            names: ["Allagan Bomb", "Vassago"],
            nameIds: [1873, 1876],
          },
        ],
      },
      cards: [
        {
          id: "allagan-bomb-napalms",
          type: "lead",
          placement: "lead",
          mechanicName: "Allagan Napalms",
          command: "Kill Napalms before they reach the center bomb.",
          see: "Small Napalms move from each lane toward the middle",
          detail:
            "Napalms explode when they reach the central Allagan Bomb. The bomb remains invulnerable while any Vassago lives, so return to your lane's Vassago after stopping the adds.",
          cues: ["adds", "raidwide"],
          roleNotes: {
            tank: "Keep your Vassago in its lane and face it away from players.",
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "late-party-finder", "bossmod"],
          },
        },
      ],
    },
    {
      id: "king-behemoth",
      order: 50,
      kind: "boss",
      name: "King Behemoth",
      bossNameId: 727,
      watch: {
        objectiveIndex: 6,
        enterWhen: [{ type: "target", names: ["King Behemoth"], nameIds: [727] }],
      },
      cards: [
        {
          id: "king-behemoth-ecliptic-meteor",
          type: "lead",
          placement: "lead",
          mechanicName: "Ecliptic Meteor",
          command: "Hide behind an outer comet for Ecliptic Meteor.",
          see: "King Behemoth stands and begins a long cast",
          detail:
            "Break line of sight with the boss before the cast finishes. A comet dropped inside the boss's targeting ring will not protect you.",
          cues: ["raidwide"],
          castActionIds: [1756],
          castBar: {
            abilityName: "Ecliptic Meteor",
            sourceIds: ["cgwiki", "late-party-finder", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "late-party-finder", "bossmod"],
          },
        },
        {
          id: "king-behemoth-comet-placement",
          type: "mechanic",
          placement: "support",
          mechanicName: "Comet",
          command: "Marked: drop your comet outside the boss's ring.",
          see: "A green marker appears over your character",
          detail:
            "Place it close enough to reach quickly but fully beyond Behemoth's targeting circle so it becomes valid cover later.",
          cues: ["spread"],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "late-party-finder", "bossmod"],
          },
        },
      ],
    },
    {
      id: "phlegethon",
      order: 60,
      kind: "boss",
      name: "Phlegethon",
      bossNameId: 732,
      watch: {
        objectiveIndex: 7,
        enterWhen: [{ type: "target", names: ["Phlegethon"], nameIds: [732] }],
      },
      cards: [
        {
          id: "phlegethon-ancient-flare",
          type: "lead",
          placement: "lead",
          mechanicName: "Ancient Flare",
          command: "Run to your alliance pad for Ancient Flare.",
          see: "Phlegethon moves center and begins a long cast",
          detail:
            "Each alliance needs enough players on its own outer pad to raise the barrier. Leave immediately when the cast begins; grouping on one pad leaves the others inactive and wipes the raid.",
          cues: ["raidwide", "stack"],
          castActionIds: [1730],
          castBar: {
            abilityName: "Ancient Flare",
            sourceIds: ["cgwiki", "late-party-finder", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "late-party-finder", "bossmod"],
          },
        },
        {
          id: "phlegethon-iron-claws",
          type: "mechanic",
          placement: "support",
          mechanicName: "Iron Claws",
          command: "Kill Iron Claws to free trapped players.",
          see: "A claw add grabs and immobilizes a player",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: The Labyrinth of the Ancients",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/d9f4e986d0e/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.51",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "xivapi",
      title: "XIVAPI: ContentFinderCondition 92",
      url: "https://v2.xivapi.com/api/sheet/ContentFinderCondition/92?fields=Name,ContentType,ItemLevelRequired,ClassJobLevelRequired,TerritoryType",
      kind: "game-data",
      revision: "game version c3f948214b90e498",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Labyrinth of the Ancients",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Labyrinth_of_the_Ancients",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "late-party-finder",
      title: "First Timers Guide: Labyrinth of the Ancients",
      url: "https://latetothepartyfinder.com/ffxiv-labyrinth-of-the-ancients-guide/",
      kind: "article",
      author: "Banesworth",
      revision: "2021-08-16",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: A Realm Reborn alliance modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Alliance",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
