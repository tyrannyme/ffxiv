import type { EncounterGuide } from "../types";

/**
 * Covers the Patch 7.4-reworked Dzemael Darkhold. Boss and action IDs are verified against the
 * current English game sheets.
 */
export const DZEMAEL_DARKHOLD_GUIDE = {
  schemaVersion: 3,
  id: "dzemael-darkhold-en-generated-1",
  dutyId: "cfc:13",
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
      id: "opening-trash",
      order: 1,
      kind: "trash",
      name: "Opening route",
      cards: [
        {
          id: "opening-no-crystal-veil",
          type: "duty-note",
          placement: "lead",
          when: "The wall-free route to the first boss",
          severity: "wipe-risk",
          command: "Split the opening route unless the group is ready.",
          see: "No wall and no purple Crystal Veil light",
          detail:
            "Patch 7.4 removed the old damage-reduction light. The open route can gather about six packs, so use strong mitigation from the start or stop before the full pull.",
          cues: ["adds", "tankbuster"],
          roleNotes: {
            tank: "Commit mitigation before every pack finishes grouping.",
            healer: "Expect sustained damage without the former Crystal Veil reduction.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "post-74-field-notes", "current-pull-discussion"],
          },
        },
        {
          id: "trash-physical-vulnerability",
          type: "duty-note",
          placement: "support",
          when: "The tank gains Physical Vulnerability Up",
          severity: "important",
          command: "Esuna Physical Vulnerability Up immediately.",
          see: "A removable Physical Vulnerability Up debuff on the tank",
          detail:
            "Large pulls become much less stable while the tank takes increased physical damage. The status is dispellable in current game data.",
          cues: ["tankbuster"],
          roleNotes: {
            healer: "Use Esuna as soon as the debuff appears.",
            tank: "Layer mitigation until the debuff is removed.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "current-pull-discussion", "game-data"],
          },
        },
      ],
    },
    {
      id: "all-seeing-eye",
      order: 10,
      kind: "boss",
      name: "All-seeing Eye",
      bossNameId: 1397,
      watch: {
        objectiveIndex: 0,
        enterWhen: [
          {
            type: "target",
            names: ["All-seeing Eye"],
            nameIds: [1397],
          },
        ],
      },
      cards: [
        {
          id: "eye-void-matter",
          type: "lead",
          placement: "lead",
          mechanicName: "Void Matter",
          command: "Wait in the center, then move into a cleared wave.",
          see: "Overlapping circles form around the arena edge",
          detail:
            "Two outer waves resolve before the center is covered. Hold the middle, watch which outer set explodes first, then cross into that cleared space before the final center circle.",
          cues: ["sequence"],
          castActionIds: [45567, 45568],
          castBar: {
            abilityName: "Void Matter",
            sourceIds: ["cgwiki", "post-74-field-notes", "game-data"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "post-74-field-notes", "game-data"],
          },
        },
      ],
    },
    {
      id: "taulurd",
      order: 20,
      kind: "boss",
      name: "Taulurd",
      bossNameId: 1415,
      watch: {
        objectiveIndex: 1,
        enterWhen: [{ type: "target", names: ["Taulurd"], nameIds: [1415] }],
      },
      cards: [
        {
          id: "taulurd-firewater",
          type: "lead",
          placement: "lead",
          mechanicName: "Firewater",
          command: "Leave the four Firewater circles.",
          see: "Untargetable ledge adds cast circles at fixed positions",
          detail:
            "Do not chase the Deepvoid Slaves; they cannot be targeted. Dodge their set circle pattern, then expect their instant Boulderdash to damage the whole party.",
          cues: ["adds", "raidwide"],
          castActionIds: [45575],
          castBar: {
            abilityName: "Firewater",
            sourceIds: ["cgwiki", "post-74-field-notes", "game-data"],
          },
          roleNotes: {
            healer: "Recover the party after Boulderdash; it has no cast bar.",
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "post-74-field-notes", "game-data"],
          },
        },
      ],
    },
    {
      id: "batraal",
      order: 30,
      kind: "boss",
      name: "Batraal",
      bossNameId: 1396,
      watch: {
        objectiveIndex: 3,
        enterWhen: [{ type: "target", names: ["Batraal"], nameIds: [1396] }],
      },
      cards: [
        {
          id: "batraal-corrupted-crystal",
          type: "lead",
          placement: "lead",
          mechanicName: "Corrupted Crystals",
          command: "Swap to the tethered Corrupted Crystal.",
          see: "A purple beam links Batraal to one crystal and he becomes invulnerable",
          detail:
            "Stop attacking Batraal and destroy the linked crystal. Keep watching the marked player and Desolation lines while the party changes targets.",
          cues: ["adds"],
          castActionIds: [45581],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "post-74-field-notes", "game-data"],
          },
        },
        {
          id: "batraal-desolation",
          type: "mechanic",
          placement: "support",
          mechanicName: "Desolation",
          command: "Point away from the party, then sidestep the line.",
          see: "A crosshair marks one player as Batraal begins Desolation",
          detail:
            "The marked player controls the long narrow line. Keep its path clear of the group and move sideways before each cast resolves.",
          cues: ["lane"],
          castActionIds: [45582],
          castBar: {
            abilityName: "Desolation",
            sourceIds: ["cgwiki", "game-data"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "post-74-field-notes", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: Dzemael Darkhold",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/4a36cbca533/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.55",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "patch-7-4",
      title: "Patch 7.4 Notes",
      url: "https://na.finalfantasyxiv.com/lodestone/topics/detail/597d1b99656a1a0d3ba6501a48d43ec46c667068/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.4",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Dzemael Darkhold",
      url: "https://ffxiv.consolegameswiki.com/wiki/Dzemael_Darkhold",
      kind: "wiki",
      revision: "current post-7.4 page retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "post-74-field-notes",
      title: "Legacy Dungeon Changes — 7.4 Edition",
      url: "https://www.reddit.com/r/ffxivdiscussion/comments/1pnzu1y/legacy_dungeon_changes_74_edition/",
      kind: "community",
      author: "BlackmoreKnight",
      revision: "2025-12-16 post-7.4 field test",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "current-pull-discussion",
      title: "Current Dzemael Darkhold pull discussion",
      url: "https://www.reddit.com/r/TalesFromDF/comments/1r7b6dn/im_sorry_that_i_cant_split_packs/",
      kind: "community",
      revision: "post-7.4 discussion retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pocket-guide",
      title: "Dzemael Darkhold (Normal) — FFXIV Pocket Guide",
      url: "https://ffxivguide.akurosia.org/arr/dzemael-darkhold.html",
      kind: "game-data",
      revision: "current Dawntrail data retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV English game sheets",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "auto-duty",
      title: "AutoDuty territory 1330 route",
      url: "https://github.com/erdelf/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/%281330%29%20Dzemael%20Darkhold.json",
      kind: "code",
      author: "AutoDuty contributors",
      revision: "b0547001a582587ded977d08cb4c54fce7d42df7",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
