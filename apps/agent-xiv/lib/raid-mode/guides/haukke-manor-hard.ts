import type { EncounterGuide } from "../types";

/**
 * Covers Haukke Manor (Hard), not the level-28 normal duty. Target and selected cast identities
 * are verified against current English game data.
 */
export const HAUKKE_MANOR_HARD_GUIDE = {
  schemaVersion: 3,
  id: "haukke-manor-hard-en-generated-1",
  dutyId: "cfc:19",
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
      id: "purple-light-hall",
      order: 1,
      kind: "trash",
      name: "Hall before Ash",
      cards: [
        {
          id: "purple-light-lines",
          type: "duty-note",
          placement: "lead",
          when: "The corridor with purple lights in the walls",
          severity: "wipe-risk",
          command: "Run through to the corner; do not fight in the hall.",
          see: "Purple wall lights firing repeated line attacks",
          detail:
            "Enemies also emerge from rooms on both sides. Gather them at the corner, or stop there instead of extending the already-large pull to the sealed door.",
          cues: ["lane", "adds"],
          roleNotes: {
            tank: "Use strong mitigation if extending the pull beyond the corner.",
            healer: "Expect a sharp spike as the hidden enemies join at the corner.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["ff14-beginner", "gamer-escape"],
          },
        },
      ],
    },
    {
      id: "manor-jester",
      order: 10,
      kind: "boss",
      name: "Manor Jester",
      bossNameId: 426,
      watch: {
        objectiveIndex: 0,
        enterWhen: [{ type: "target", names: ["Manor Jester"], nameIds: [426] }],
      },
      cards: [
        {
          id: "jester-void-blizzard",
          type: "lead",
          placement: "lead",
          mechanicName: "Void Blizzard",
          command: "Interrupt or stun it; otherwise Esuna the Slow.",
          see: "Void Blizzard targets a party member",
          detail:
            "Keep moving out of the lingering ice circles while handling the summoned Manor Butlers. The purple resurrection circle itself does not damage players.",
          cues: ["adds"],
          castActionIds: [1697],
          castBar: {
            abilityName: "Void Blizzard",
            sourceIds: ["ff14-beginner", "ffxiv-game-data"],
          },
          roleNotes: {
            tank: "Interject or stun the cast when available.",
            ranged: "Head Graze can stop the cast when its bar flashes.",
            healer: "Esuna Slow if the cast resolves.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ff14-beginner", "ffxiv-info", "ffxiv-game-data"],
          },
        },
      ],
    },
    {
      id: "ash",
      order: 20,
      kind: "boss",
      name: "Ash",
      bossNameId: 2341,
      watch: {
        objectiveIndex: 1,
        enterWhen: [{ type: "target", names: ["Ash"], nameIds: [2341] }],
      },
      cards: [
        {
          id: "ash-abyssal-charge",
          type: "lead",
          placement: "lead",
          mechanicName: "Abyssal Charge",
          command: "Take a gap in the six lines, then re-check the grid.",
          see: "Ash moves to the center and begins Abyssal Charge",
          detail:
            "The first radial lines are followed by a grid pattern. Keep clear of persistent spinning blue scythes while changing lanes.",
          cues: ["lane", "sequence"],
          castActionIds: [1706],
          castBar: {
            abilityName: "Abyssal Charge",
            sourceIds: ["ff14-beginner", "ffxiv-game-data"],
          },
          roleNotes: {
            healer: "Esuna the Paralysis from Abyssal Transfixion after the dodge.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ff14-beginner", "gamer-escape", "ffxiv-game-data"],
          },
        },
      ],
    },
    {
      id: "halicarnassus",
      order: 30,
      kind: "boss",
      name: "Halicarnassus",
      bossNameId: 2346,
      watch: {
        objectiveIndex: 2,
        enterWhen: [{ type: "target", names: ["Halicarnassus"], nameIds: [2346] }],
      },
      cards: [
        {
          id: "halicarnassus-add-absorption",
          type: "lead",
          placement: "lead",
          mechanicName: "Fatal Allure → Blood Rain",
          command: "Drop every add; stop boss damage during each wave.",
          see: "Adds appear as Halicarnassus reaches 80%, 60%, and 40%",
          detail:
            "An absorbed add's remaining HP powers Blood Rain. At 40%, stop on Halicarnassus and burst Lady Amandine—use DPS Limit Break if available—before pushing the boss lower.",
          cues: ["adds", "raidwide"],
          roleNotes: {
            tank: "If a healthy add is absorbed, Reprisal and Tank Limit Break may salvage Blood Rain.",
            healer: "Top the party before each Blood Rain; its damage scales with absorbed HP.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "ff14-beginner", "official-forum", "reddit-psa"],
          },
        },
        {
          id: "halicarnassus-beguiling-mist",
          type: "mechanic",
          placement: "support",
          mechanicName: "Beguiling Mist",
          command: "Spread away from the boss before the charm.",
          see: "Halicarnassus begins the arena-wide Beguiling Mist cast",
          detail:
            "The charm walks everyone toward the boss. Starting spread reduces overlap from the following Void Fire IV target circle.",
          cues: ["spread"],
          castActionIds: [1719, 1717],
          castBar: {
            abilityName: "Beguiling Mist",
            followupAbilityNames: ["Void Fire IV"],
            sourceIds: ["cgwiki", "gamer-escape", "ffxiv-game-data"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "ff14-beginner", "ffxiv-game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: Haukke Manor (Hard)",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/61c74c68e00/",
      kind: "official",
      author: "Square Enix",
      revision: "current page retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Haukke Manor (Hard)",
      url: "https://ffxiv.consolegameswiki.com/wiki/Haukke_Manor_(Hard)",
      kind: "wiki",
      revision: "current page retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-escape",
      title: "Haukke Manor (Hard)",
      url: "https://ffxiv.gamerescape.com/wiki/Haukke_Manor_(Hard)",
      kind: "wiki",
      revision: "current page retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ff14-beginner",
      title: "Haukke Manor (Hard) strategy guide",
      url: "https://ff14beginnersite.com/dungeons-haukke-manor-hard/",
      kind: "article",
      author: "FF14 Beginner Strategy",
      revision: "2026 page retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxiv-info",
      title: "Haukke Manor (Hard) Dungeon Guide",
      url: "https://www.ffxivinfo.com/dungeons/haukke-manor-hard",
      kind: "article",
      author: "Xenor",
      revision: "current page retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "official-forum",
      title: "Haukke Manor (Hard) — Halicarnassus",
      url: "https://forum.square-enix.com/ffxiv/threads/466096-Haukke-Manor-%28Hard%29-Halicarnassus",
      kind: "community",
      author: "Square Enix forum players",
      revision: "2022-06-15 practitioner report",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "reddit-psa",
      title: "PSA to everyone sick of wiping to the final boss of Haukke Manor (Hard)",
      url: "https://www.reddit.com/r/ffxiv/comments/wgh7vb/psa_to_everyone_sick_of_wiping_to_the_final_boss/",
      kind: "community",
      revision: "2022 practitioner discussion",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxiv-game-data",
      title: "FFXIV English game sheets",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "auto-duty",
      title: "AutoDuty territory 350 route",
      url: "https://github.com/erdelf/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/%28350%29%20Haukke%20Manor%20%28Hard%29.json",
      kind: "code",
      author: "AutoDuty contributors",
      revision: "b0547001a582587ded977d08cb4c54fce7d42df7",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
