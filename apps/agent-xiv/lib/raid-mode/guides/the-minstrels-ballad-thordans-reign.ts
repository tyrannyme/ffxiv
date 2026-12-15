import type { EncounterGuide } from "../types";

/**
 * Sparse, synced-first coverage for CFC 91. The Knights phase cannot be
 * skipped while unsynced, so its wipe mechanics remain on the primary route.
 */
export const THE_MINSTRELS_BALLAD_THORDANS_REIGN_GUIDE = {
  schemaVersion: 3,
  id: "the-minstrels-ballad-thordans-reign-en-generated-1",
  dutyId: "cfc:91",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
    prepSectionId: "before-pull",
  },
  sections: [
    {
      id: "before-pull",
      order: 10,
      kind: "prep",
      name: "Before the pull",
      cards: [
        {
          id: "synced-assignments",
          type: "duty-note",
          placement: "reference",
          when: "Synced or minimum-item-level",
          severity: "wipe-risk",
          command: "Assign clock spots, tanks, and Leap positions.",
          see: "Before engaging King Thordan",
          detail:
            "Agree on clock spots, each tank's knight, and three Skyward Leap positions before pulling. The add and final Knight sequences require the whole party to resolve simultaneous jobs.",
          cues: ["spread", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "xiv-jp-raids"],
          },
        },
        {
          id: "unsynced-forced-knights",
          type: "duty-note",
          placement: "reference",
          when: "Unsynced farm",
          severity: "important",
          command: "Expect the full adds phase; it cannot be skipped.",
          see: "Thordan reaches 0.1% in the opening phase",
          detail:
            "Extra damage does not bypass the transition: Thordan's health locks and the Knights phase still plays. Keep the key add priorities in view even on an unrestricted run.",
          cues: ["adds"],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki"],
          },
        },
      ],
    },
    {
      id: "king-thordan",
      order: 20,
      kind: "boss",
      name: "King Thordan",
      bossNameId: 3632,
      watch: {
        enterWhen: [{ type: "target", names: ["King Thordan"], nameIds: [3632] }],
      },
      cards: [
        {
          id: "heavensflame-break-chains",
          type: "lead",
          placement: "lead",
          mechanicName: "Heavensflame and Conviction",
          command: "Spread, break chains, then occupy a tower.",
          see: "Burning-chain tethers and red circles, followed by towers",
          detail:
            "Break your Burning Chain while moving to a safe clock spot. Then take an unoccupied Conviction tower; wait for any circle in it to resolve first. A missed tower heavily damages and paralyzes the party.",
          cues: ["spread", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "xiv-jp-raids"],
          },
        },
        {
          id: "sacred-cross-and-spiral-thrust",
          type: "mechanic",
          placement: "support",
          mechanicName: "Sacred Cross → Spiral Thrust",
          command: "Burn Zephirin below half; leave the charge lanes.",
          see: "Zephirin's long Sacred Cross cast, then three edge knights",
          detail:
            "Lower Ser Zephirin below 50% before Sacred Cross resolves. Afterward, the three knights charge through the arena; move out of their straight lanes rather than trying to absorb the knockback.",
          cues: ["adds", "lane"],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki"],
          },
        },
        {
          id: "meteors-kill-small-then-center",
          type: "mechanic",
          placement: "support",
          mechanicName: "Comet and Meteor Circles",
          command: "Kill Comet Circles, then burn the center Meteor.",
          see: "Eight edge Comet Circles and one central Meteor Circle",
          detail:
            "Prioritize the eight Comet Circles, then immediately switch to the central Meteor Circle. One small comet landing is survivable, but two are not; use Limit Break if the central add is at risk.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "xiv-jp-raids"],
          },
        },
        {
          id: "ultimate-end-mitigate",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ultimate End",
          command: "Group, shield, and mitigate Ultimate End.",
          see: "Thordan returns and repeats The Light of Ascalon",
          detail:
            "Stay off the edge through the repeated knockbacks, then use party mitigation and shields before Ultimate End. Its damage rises with deaths during the Knights phase.",
          cues: ["raidwide", "knockback"],
          roleNotes: {
            healer:
              "Plan shields and recovery before Ultimate End; prior add-phase deaths make it hit harder.",
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki"],
          },
        },
        {
          id: "final-shield-bash-spear",
          type: "mechanic",
          placement: "support",
          mechanicName: "Holy Shield Bash → Spear of the Fury",
          command: "Shield the marked healer with an ordered line.",
          see: "A healer is marked, then Zephirin appears to charge them",
          detail:
            "The marked healer moves outward. Put the off-tank closest to Zephirin, the rest of the party between that tank and healer, and keep the main tank out; a death to the charge causes a wipe.",
          cues: ["line-stack", "tankbuster"],
          roleNotes: {
            tank: "Off-tank anchors the interception with heavy mitigation; main tank stays out while holding Thordan.",
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "console-games-wiki",
      title: "The Minstrel's Ballad: Thordan's Reign",
      url: "https://consolegameswiki.com/wiki/The_Minstrel%27s_Ballad%3A_Thordan%27s_Reign",
      kind: "wiki",
      revision: "current page retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "xiv-jp-raids",
      title: "Thordan EX",
      url: "https://xivjpraids.com/3.0_heavensward/extreme_trials/thordan/",
      kind: "community",
      author: "XIV JP Raids",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: CFC 91, BNpcName, and Action sheets",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
