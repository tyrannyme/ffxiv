import type { EncounterGuide } from "../types";

/**
 * Synced Extreme has a second sword clash, Dark Levin, tank swaps, and a
 * split-arena final phase. Those additions make the normal-mode guide unsafe
 * as a substitute, even when this duty is entered unrestricted.
 */
export const THE_POOL_OF_TRIBUTE_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "the-pool-of-tribute-extreme-en-generated-1",
  dutyId: "cfc:244",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "phased-single-boss",
    prepSectionId: "extreme-prep",
  },
  sections: [
    {
      id: "extreme-prep",
      order: 5,
      kind: "prep",
      name: "Synced Extreme",
      cards: [
        {
          id: "extreme-not-normal-or-solo",
          type: "duty-note",
          placement: "reference",
          when: "Before pulling",
          severity: "wipe-risk",
          command: "Assign both sword tanks and the orb tank first.",
          see: "The party enters a level 70, item-level 300 Extreme trial",
          detail:
            "This is not the level 63 normal trial: Extreme requires two Blade Shadow clashes, with a tank swap between them and Dark Levin interception. Unrestricted damage does not remove those forced interactions; do not plan it as a solo burn.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "pocket-guide", "accomp"],
          },
        },
      ],
    },
    {
      id: "susano",
      order: 10,
      kind: "boss",
      name: "Susano",
      bossNameId: 6221,
      watch: {
        enterWhen: [{ type: "target", names: ["Susano"], nameIds: [6221] }],
        phases: [
          {
            id: "opening",
            order: 1,
            name: "Opening",
            enterWhen: [{ type: "target", names: ["Susano"], nameIds: [6221] }],
          },
          {
            id: "blade-clashes",
            order: 2,
            name: "Blade clashes",
            enterWhen: [
              {
                type: "target",
                names: ["Ame-no-Murakumo"],
                nameIds: [6225],
              },
            ],
          },
          {
            id: "split-arena",
            order: 3,
            name: "Split arena",
            enterWhen: [{ type: "cast", actionIds: [8226] }],
          },
        ],
      },
      cards: [
        {
          id: "blade-shadow-two-clashes",
          type: "lead",
          placement: "lead",
          mechanicName: "Blade Shadow ×2",
          command: "Tank clash; off-tank pop orbs; burn both swords.",
          see: "Susano takes the giant sword and a white-purple interaction marker appears",
          detail:
            "The assigned tank claims Blade's Shadow and keeps the active-time input going. The other tank intercepts Dark Levin starting northeast and clockwise while the party kills Ame-no-Murakumo. Repeat with tanks swapped: the clash tank receives Slashing Resistance Down II. A failed clash or either living sword wipes the raid.",
          cues: ["adds", "sequence"],
          roleNotes: {
            tank: "Assign clash one/clash two; the free tank takes Dark Levin in NE → SE → SW → NW order.",
            healer:
              "Sustain the clash tank and constant raid damage; help the sword check only when safe.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "pocket-guide", "accomp"],
          },
        },
        {
          id: "churning-stop",
          type: "mechanic",
          placement: "support",
          mechanicName: "Churn → Churning",
          command: "At three seconds, sheathe and stop completely.",
          see: "A die countdown appears over Churning targets",
          detail:
            "Movement, attacks, and auto-attacks as the countdown expires cause heavy damage and Lightning Resistance Down. When Rasen Kaikyo overlaps it, leave the first puddles, stop to resolve Churning, then move for the next set.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "pocket-guide"],
          },
        },
        {
          id: "yata-safe-lane-and-stack",
          type: "mechanic",
          placement: "support",
          mechanicName: "Yata-no-Kagami → Brightstorm",
          command: "Take the thin knockback lane, then stack.",
          see: "A red arrow marks a player and Susano says, “The seas part for we alone!”",
          detail:
            "The marked player is knocked back; the narrow line between Susano and that player is safe from the following Seasplitter. Stay in that lane, then stack on the marked player for Brightstorm. If a Thunderhead is present, keep it from lining up through the safe lane.",
          cues: ["knockback", "stack"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "pocket-guide"],
          },
        },
        {
          id: "stormsplitter-swap",
          type: "mechanic",
          placement: "support",
          mechanicName: "Stormsplitter",
          command: "Mitigate, take it alone, then tank swap.",
          see: "Susano casts Stormsplitter in the split-arena phase",
          detail:
            "It is a high-damage tankbuster that applies Slashing Resistance Down II. Keep Susano faced away from the party, use a cooldown, and swap immediately after each hit; healers should pre-plan single-target recovery.",
          cues: ["tankbuster", "cleave"],
          castActionIds: [8227],
          castBar: {
            abilityName: "Stormsplitter",
            sourceIds: ["pocket-guide", "game-data"],
          },
          roleNotes: {
            tank: "Use a cooldown and provoke/swap immediately after the hit.",
            healer: "Prepare strong single-target healing for every hit.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "pocket-guide", "game-data"],
          },
        },
        {
          id: "levinbolt-marked-or-party-cross",
          type: "mechanic",
          placement: "support",
          mechanicName: "Levinbolt",
          command: "Cross the cleft: marked move; stunned means party moves.",
          see: "Purple Levinbolt markers appear during the split-arena phase",
          detail:
            "For ordinary Levinbolt, marked players cross to the opposite half and drop their AoEs away from the party. For the stunned version, marked players cannot move, so every unmarked player crosses instead. Cross the central cleft quickly; standing in it too long kills you.",
          cues: ["spread", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "pocket-guide", "accomp"],
          },
        },
        {
          id: "hidden-gate-free-dps",
          type: "mechanic",
          placement: "reference",
          mechanicName: "the Hidden Gate → the Sealed Gate",
          command: "Track the prisoner through the shuffle; break it.",
          see: "A DPS is trapped in a stone prison that shuffles with decoys",
          detail:
            "Keep the occupied prison targeted or mark it before the shuffle. It is the bottom-most enemy in the enmity list; break it before the Sealed Gate kills the trapped player.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "pocket-guide"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV datamining: CFC 244, TerritoryType 677, BNpcName 6221/6225, and Action IDs",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "consolegameswiki",
      title: "The Pool of Tribute (Extreme)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Pool_of_Tribute_(Extreme)",
      kind: "wiki",
      revision: "oldid 1511366",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pocket-guide",
      title: "The Pool of Tribute (Extreme)",
      url: "https://ffxiv.guide/sb/susano-extreme",
      kind: "article",
      author: "FFXIV Pocket Guide",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "accomp",
      title: "FFXIV: Susano Extreme Guide",
      url: "https://accomp.me/ffxiv-susano-extreme-guide/",
      kind: "article",
      author: "Accomp",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
