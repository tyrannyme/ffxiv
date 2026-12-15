import type { EncounterGuide } from "../types";

/**
 * Current practitioner sources describe the 6.2 Duty Support rework; identity and action IDs are
 * corroborated by local game data.
 */
export const THE_KEEPER_OF_THE_LAKE_GUIDE = {
  schemaVersion: 3,
  id: "the-keeper-of-the-lake-en-generated-1",
  dutyId: "cfc:32",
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
      id: "einhander",
      order: 10,
      kind: "boss",
      name: "Einhander",
      bossNameId: 3369,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Einhander"],
            nameIds: [3369],
          },
        ],
      },
      cards: [
        {
          id: "einhander-ceruleum-tanks",
          type: "lead",
          placement: "lead",
          mechanicName: "Resounding Screech",
          command: "Leave the glowing red tanks · Dodge the cannon",
          see: "Small Einhanders drop tanks, then some tanks glow red",
          detail:
            "The glowing tanks explode in large circles. At the same time, keep out of Einhander's cannon line; after the first tanks explode, more can begin glowing.",
          cues: ["sequence", "lane"],
          castActionIds: [29270, 29271, 29272, 29275],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
      ],
    },
    {
      id: "magitek-gunship",
      order: 20,
      kind: "boss",
      name: "Magitek Gunship",
      bossNameId: 3373,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["magitek gunship", "Magitek Gunship"],
            nameIds: [3373, 5559],
          },
        ],
      },
      cards: [
        {
          id: "gunship-flame-thrower",
          type: "lead",
          placement: "lead",
          mechanicName: "Flame Thrower",
          command: "Leave the cone and stay out of its fire",
          see: "A large cone telegraph targets a player, then persists",
          detail:
            "The flame lasts for several seconds after the initial hit. Do not step back into the burning cone while handling the other ground attacks.",
          cues: ["cleave"],
          castActionIds: [3389, 3390],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "gunship-vanguard",
          type: "mechanic",
          placement: "support",
          mechanicName: "Cohort adds",
          command: "Kill the Signifer and Vanguard promptly",
          see: "A 6th Cohort Signifer or Vanguard joins the gunship",
          detail:
            "Return to the gunship once the add is down; still move out of its visible line and cone attacks.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
      ],
    },
    {
      id: "midgardsormr",
      order: 30,
      kind: "boss",
      name: "Midgardsormr",
      bossNameId: 3374,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Midgardsormr"],
            nameIds: [3374, 7641, 11639],
          },
        ],
      },
      cards: [
        {
          id: "midgardsormr-animadversion",
          type: "lead",
          placement: "lead",
          mechanicName: "Animadversion",
          command: "Kill both Mirage Dragons before the gauge fills",
          see: "Midgardsormr becomes untargetable and an Aether gauge begins filling",
          detail:
            "The targetable dragons are the priority. A full gauge causes the incoming Animadversion to wipe the party; partial gauge still makes the hit stronger.",
          cues: ["adds", "raidwide"],
          castActionIds: [29281],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "midgardsormr-antipathy",
          type: "mechanic",
          placement: "support",
          mechanicName: "Antipathy",
          command: "Stand in the middle ring, then move center",
          see: "Fire blooms center first, then expands through two rings",
          detail:
            "Wait in the safe middle ring for the center fire to vanish, then move into the center before the outer ring resolves.",
          cues: ["sequence"],
          castActionIds: [29286, 29287, 29288],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "midgardsormr-akh-morn",
          type: "mechanic",
          placement: "support",
          mechanicName: "Akh Morn",
          command: "Stack on the marked player until every hit ends",
          see: "A stack marker appears on one party member",
          detail: "This marker hits repeatedly, so remain stacked after the first impact.",
          cues: ["stack"],
          castActionIds: [29283, 29284],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "midgardsormr-phantom-lines",
          type: "mechanic",
          placement: "support",
          mechanicName: "Phantom Kin",
          command: "Stay out of the boss and phantom line attacks",
          see: "Two untargetable Mirage Dragons appear beside the arena",
          detail:
            "The dragons fire follow-up Admonishment lines while Midgardsormr layers a close or outer attack. Re-check the dragon facings before moving.",
          cues: ["lane", "sequence"],
          castActionIds: [29277, 29280, 29290, 29278, 29279],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Keeper of the Lake",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Keeper_of_the_Lake",
      kind: "wiki",
      revision: "oldid 1490473",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Keeper of the Lake — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-keeper-of-the-lake",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Keeper of the Lake modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Dungeon/D29TheKeeperoftheLake",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
