import type { EncounterGuide } from "../types";

/**
 * Covers the original eight-player challenge trial, not the later four-player Porta Decumana
 * encounter or the level-90 Unreal variant.
 */
export const THE_MINSTRELS_BALLAD_ULTIMAS_BANE_GUIDE = {
  schemaVersion: 3,
  id: "the-minstrels-ballad-ultimas-bane-en-generated-1",
  dutyId: "cfc:68",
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
      id: "ultima-weapon",
      order: 10,
      kind: "boss",
      name: "The Ultima Weapon",
      bossNameId: 2137,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["The Ultima Weapon"],
            nameIds: [2137],
          },
        ],
      },
      cards: [
        {
          id: "viscous-aetheroplasm-swap",
          type: "lead",
          placement: "lead",
          mechanicName: "Viscous Aetheroplasm",
          command: "Tanks: swap at 3; everyone stays off his front.",
          see: "The active tank's Viscous Aetheroplasm stack count reaches 3",
          detail:
            "A fifth stack kills its holder. The debuff is applied by an uncast, close-range hit on Ultima's target, so non-tanks must stay clear of the boss's front as well.",
          cues: ["tankbuster"],
          castActionIds: [1503, 1546],
          roleNotes: {
            tank: "Provoke cleanly at 3 stacks; do not wait for the lethal fifth stack.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "aetheric-boon-intercept",
          type: "mechanic",
          placement: "support",
          mechanicName: "Aetheric Boon",
          command: "Regroup, then soak one orb from every tethered pair.",
          see: "A knockback resolves and paired orbs begin moving together",
          detail:
            "Letting a pair collide wipes the party. Agree on the group-up point before the pull, intercept each pair in time, and heal between hits when the tether length allows it.",
          cues: ["knockback", "adds"],
          castActionIds: [1511, 1512, 1513],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "final-aetheric-boon",
          type: "mechanic",
          placement: "support",
          mechanicName: "Final Aetheric Boon",
          command: "Use Tank LB3 if ready; clear all four pairs quickly.",
          see: "The final set forms four very short tethered pairs",
          detail:
            "This is the all-or-nothing orb check: every pair must be intercepted before its partners meet. Use a pre-agreed assignment rather than improvising paths.",
          cues: ["sequence", "adds"],
          castActionIds: [1511, 1512, 1513],
          roleNotes: {
            tank: "Use Tank Limit Break 3 during the setup if the party has it available.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "xiv-jp-raids", "bossmod"],
          },
        },
        {
          id: "ultima-enrage",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Ultima",
          command: "Burn Ultima before the long cast completes.",
          see: "Ultima centers itself and begins the long named cast",
          detail:
            "The ten-minute hard enrage kills the party when it resolves. Save no damage for a later phase; use a remaining Limit Break if it can secure the kill.",
          cues: ["raidwide"],
          castActionIds: [1516],
          castBar: {
            abilityName: "Ultima",
            sourceIds: ["cgwiki", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: The Minstrel's Ballad: Ultima's Bane",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/0de44d2eccf/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.55",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Minstrel's Ballad: Ultima's Bane",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Minstrel%27s_Ballad:_Ultima%27s_Bane",
      kind: "wiki",
      revision: "oldid 1439380",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "Ultima's Bane Extreme Guide — The Minstrel's Ballad",
      url: "https://eorzeantavern.com/ultimas-bane-extreme/",
      kind: "article",
      author: "Eorzean Tavern",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "xiv-jp-raids",
      title: "Ultima EX — Party Finder notes",
      url: "https://xivjpraids.com/2.0_a_realm_reborn/extreme_trials/ultima/",
      kind: "community",
      author: "XIV JP Raids",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Minstrel's Ballad: Ultima's Bane modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Extreme/Ex1Ultima",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
