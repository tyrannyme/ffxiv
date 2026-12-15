import type { EncounterGuide } from "../types";

/** Covers normal-mode Eden's Verse: Furor (E6N). */
export const EDENS_VERSE_FUROR_GUIDE = {
  schemaVersion: 3,
  id: "edens-verse-furor-en-generated-1",
  dutyId: "cfc:719",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
  },
  sections: [
    {
      id: "heritors-of-fury",
      order: 10,
      kind: "boss",
      name: "Heritors of Fury",
      bossNameId: 9287,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Garuda", "Ifrit", "Raktapaksa"],
            nameIds: [9287, 9288, 9289],
          },
        ],
      },
      cards: [
        {
          id: "air-bump-split-stacks",
          type: "lead",
          placement: "lead",
          mechanicName: "Air Bump",
          command: "Pair on each blue marker; keep the pairs apart.",
          see: "Two players receive blue circular stack markers",
          detail:
            "Each marked player needs at least one unmarked partner. Do not combine the two markers; move out of the follow-up ground AoEs after the stacks resolve.",
          cues: ["stack"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "eorzean-tavern", "prima-games"],
          },
        },
        {
          id: "central-knockback-stay-close",
          type: "mechanic",
          placement: "support",
          mechanicName: "Central Knockback",
          command: "Stand just outside the blue circle before the push.",
          see: "A large blue circle appears at the arena center",
          detail:
            "The circle knocks everyone away. Starting close keeps the push from sending you into the lethal outer edge; knockback immunity also works.",
          cues: ["knockback"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "eorzean-tavern", "twinfinite"],
          },
        },
        {
          id: "vacuum-slice-commit-side",
          type: "mechanic",
          placement: "support",
          mechanicName: "Vacuum Slice",
          command: "Choose a side of the cut and stay there.",
          see: "A red line crosses the arena and leaves a purple divide",
          detail:
            "The persistent divide is lethal to cross. Solve the following orb and knockback mechanics on the half where you started.",
          cues: ["lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "eorzean-tavern", "prima-games"],
          },
        },
        {
          id: "hands-of-hell-share-tethers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Hands of Hell",
          command: "Pass the extra tethers so three players hold one each.",
          see: "One player receives three red tethers",
          detail:
            "Holding more than one tether is likely fatal. Spread the holders after trading so the subsequent attacks do not overlap the group.",
          cues: ["spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "eorzean-tavern", "twinfinite"],
          },
        },
        {
          id: "hot-foot-follow-ifrit",
          type: "mechanic",
          placement: "support",
          mechanicName: "Hot Foot",
          command: "Move to Ifrit's orb side before the kick.",
          see: "Ifrit teleports to one of the flaming edge orbs",
          detail:
            "His position is the safe area when the other orbs explode. In the combined phase, re-check the safe spot after he moves an orb.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "eorzean-tavern", "twinfinite"],
          },
        },
        {
          id: "conflag-strike-behind",
          type: "mechanic",
          placement: "support",
          mechanicName: "Conflag Strike",
          command: "Dodge the fire, then sprint behind Raktapaksa.",
          see: "Raktapaksa begins the long Conflag Strike cast amid eruptions",
          detail:
            "Keep moving through the fire patterns. Once the eruptions finish, the small safe area for the final giant frontal is directly behind the boss.",
          cues: ["cleave", "sequence"],
          castActionIds: [19438],
          castBar: {
            abilityName: "Conflag Strike",
            sourceIds: ["console-games-wiki", "eorzean-tavern", "twinfinite", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "eorzean-tavern", "twinfinite", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "console-games-wiki",
      title: "Eden's Verse: Furor",
      url: "https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Verse%3A_Furor",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "E6N Ifrit & Garuda Raid Guide – Eden's Verse: Furor",
      url: "https://eorzeantavern.com/raids/shadowbringers/edens-verse/e6n-ifrit-garuda/",
      kind: "article",
      author: "Eorzean Tavern",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "prima-games",
      title: "Final Fantasy XIV: Shadowbringers – Eden's Verse: Furor Guide",
      url: "https://primagames.com/gaming/final-fantasy-xiv-shadowbringers-edens-verse-furor-guide",
      kind: "article",
      author: "Tim McDonald",
      revision: "2020-02-27",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "twinfinite",
      title: "FFXIV: Eden's Verse Furor E6 Raid Guide",
      url: "https://twinfinite.net/guides/ffxiv-edens-verse-furor-e6-raid-guide/",
      kind: "article",
      author: "Zhiqing Wan",
      revision: "2020-02-20",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: CFC 719, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
