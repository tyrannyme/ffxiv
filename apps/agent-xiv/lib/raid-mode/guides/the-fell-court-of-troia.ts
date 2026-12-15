import type { EncounterGuide } from "../types";

/**
 * Target and action identities come from the current BossMod CFC modules; player-facing priorities
 * are corroborated by guide sources.
 */
export const THE_FELL_COURT_OF_TROIA_GUIDE = {
  schemaVersion: 3,
  id: "the-fell-court-of-troia-en-generated-1",
  dutyId: "cfc:869",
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
      id: "evil-dreamers",
      order: 10,
      kind: "boss",
      name: "Evil Dreamers",
      bossNameId: 11382,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Evil Dreamer", "Evil Dreamers"],
            nameIds: [11382],
          },
        ],
      },
      cards: [
        {
          id: "evil-dreamers-unite-mare",
          type: "lead",
          placement: "lead",
          mechanicName: "Unite Mare",
          command: "Kill one Dreamer to make a safe spot",
          see: "Dreamers fill the arena with overlapping circular AoEs",
          detail:
            "Clear a nearby Dreamer, then use its empty space while the remaining circles resolve. Keep dodging the line attacks from the arena edge.",
          cues: ["adds", "sequence"],
          castActionIds: [29621, 29622, 29628],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "bossmod"],
          },
        },
        {
          id: "evil-dreamers-endless-nightmare",
          type: "mechanic",
          placement: "support",
          mechanicName: "Endless Nightmare",
          command: "Burn down the large Dreamer before the cast ends",
          see: "The fused large Dreamer begins a long cast as smaller adds explode",
          detail:
            "This cast wipes the party if it completes; maintain damage on the large Dreamer while avoiding the growing add explosions.",
          cues: ["adds", "raidwide"],
          castActionIds: [29630],
          castBar: {
            abilityName: "Endless Nightmare",
            sourceIds: ["cgwiki", "icy-veins", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "bossmod"],
          },
        },
      ],
    },
    {
      id: "beatrice",
      order: 20,
      kind: "boss",
      name: "Beatrice",
      bossNameId: 11384,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Beatrice"],
            nameIds: [11384],
          },
        ],
      },
      cards: [
        {
          id: "beatrice-eye-of-troia",
          type: "lead",
          placement: "lead",
          mechanicName: "Eye of Troia",
          command: "Face away when the shrinking eye rings meet",
          see: "Eye rings shrink toward their marked point",
          detail:
            "The resolving gaze gives Doom if seen. On the later set, turn away for each pair of rings in sequence; Esuna can remove a missed Doom.",
          cues: ["sequence"],
          castActionIds: [29818, 29821, 29828],
          castBar: {
            abilityName: "Eye of Troia",
            sourceIds: ["cgwiki", "icy-veins", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "bossmod"],
          },
        },
        {
          id: "beatrice-beatific-scorn",
          type: "mechanic",
          placement: "support",
          mechanicName: "Beatific Scorn",
          command: "Wait on the last line, then move into the first",
          see: "Floor lines brighten and explode in the order they appeared",
          detail:
            "Use the final marked line as the initial safe space, then move into the first explosion after it resolves.",
          cues: ["sequence"],
          castActionIds: [29817],
          castBar: {
            abilityName: "Beatific Scorn",
            sourceIds: ["cgwiki", "icy-veins", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "bossmod"],
          },
        },
      ],
    },
    {
      id: "scarmiglione",
      order: 30,
      kind: "boss",
      name: "Scarmiglione",
      bossNameId: 11372,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Scarmiglione"],
            nameIds: [11372],
          },
        ],
      },
      cards: [
        {
          id: "scarmiglione-vacuum-wave",
          type: "lead",
          placement: "lead",
          mechanicName: "Vacuum Wave",
          command: "Line up with an intact wall for the knockback",
          see: "Scarmiglione prepares the arena-wide knockback near the poison edge",
          detail:
            "The outside pit inflicts Toxicosis. Stand on a direct line from the knockback source to an intact wall.",
          cues: ["knockback", "poison"],
          castActionIds: [30236],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "bossmod"],
          },
        },
        {
          id: "scarmiglione-rotten-rampage",
          type: "mechanic",
          placement: "support",
          mechanicName: "Rotten Rampage",
          command: "Spread while dodging · Keep every circle off the walls",
          see: "Ground circles alternate with a circle marker on each player",
          detail:
            "The hits break the perimeter walls needed for the knockback and build Brain Rot; three stacks cause Zombification.",
          cues: ["spread", "sequence"],
          castActionIds: [30232, 30233],
          castBar: {
            abilityName: "Rotten Rampage",
            sourceIds: ["cgwiki", "icy-veins", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "bossmod"],
          },
        },
        {
          id: "scarmiglione-creeping-decay",
          type: "mechanic",
          placement: "support",
          mechanicName: "Creeping Decay",
          command: "Kill all Necroserfs before Scarmiglione charges",
          see: "Scarmiglione disappears and eight Necroserfs spawn",
          detail:
            "A full power gauge makes the final hit of Corruptor's Pitch lethal, so burn the Necroserfs before Scarmiglione finishes charging.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Fell Court of Troia (Duty)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Fell_Court_of_Troia_(Duty)",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "The Fell Court of Troia Full Dungeon Guide",
      url: "https://www.icy-veins.com/ffxiv/the-fell-court-of-troia-full-dungeon-guide",
      kind: "article",
      author: "Lyra",
      revision: "2022-08-24",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Fell Court of Troia modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Endwalker/Dungeon/D10Troia",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
