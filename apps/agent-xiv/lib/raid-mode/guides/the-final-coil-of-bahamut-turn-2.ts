import type { EncounterGuide } from "../types";

/**
 * Covers the synced, minimum-item-level encounter. Target identity is verified from current game
 * data; mechanic presentation and phase timing still need a current-client review.
 */
export const THE_FINAL_COIL_OF_BAHAMUT_TURN_2_GUIDE = {
  schemaVersion: 3,
  id: "the-final-coil-of-bahamut-turn-2-en-generated-1",
  dutyId: "cfc:108",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
    prepSectionId: "sync-scope",
  },
  sections: [
    {
      id: "sync-scope",
      order: 5,
      kind: "prep",
      name: "Synced scope",
      cards: [
        {
          id: "unsynced-skips",
          type: "duty-note",
          placement: "reference",
          when: "Running unsynced",
          severity: "useful",
          command: "Expect high damage to skip the node and tether phases.",
          detail:
            "The boss cards describe the synced encounter. Unsynced damage can end the fight before its 60% node transition or before later phase-three combinations.",
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-info"],
          },
        },
      ],
    },
    {
      id: "kaliya",
      order: 10,
      kind: "boss",
      name: "Kaliya",
      bossNameId: 3197,
      watch: {
        enterWhen: [{ type: "target", names: ["Kaliya"], nameIds: [3197] }],
      },
      cards: [
        {
          id: "node-separation",
          type: "lead",
          placement: "lead",
          mechanicName: "Node transition",
          command: "Keep nodes apart; kill Weapons and Gravity together.",
          see: "Kaliya becomes untargetable at centre and three Nodes appear",
          detail:
            "At 60%, tanks take the Weapons and Gravity Nodes and keep them separated from each other and the rotating Electric Node. If nodes meet, they merge and become much harder to kill. Bring Weapons and Gravity low together so neither can absorb Electric; finish Electric last.",
          cues: ["adds", "sequence"],
          roleNotes: {
            tank: "Take one of the two targetable Nodes and kite it away from the other Nodes.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-info"],
          },
        },
        {
          id: "barofield-hitbox",
          type: "mechanic",
          placement: "support",
          mechanicName: "Barofield",
          command: "Never dodge through Kaliya's hitbox.",
          see: "A damaging field surrounds Kaliya",
          detail:
            "The field persists after its first use. Crossing it gives damage, Heavy, and Vulnerability Up, which commonly turns the following Nerve Gas sequence lethal.",
          cues: ["poison"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-info"],
          },
        },
        {
          id: "seed-order",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Seed of the River & Sea",
          command: "Middle blue first: stack. Outer red first: spread.",
          see: "Kaliya's middle or outer heads fire a blue or red orb first",
          detail:
            "The head order telegraphs the next two resolves. Middle blue means the targeted Sea beam is shared first, then River missiles require a spread. Outer red reverses that order.",
          cues: ["stack", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-info"],
          },
        },
        {
          id: "secondary-primary-head",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Secondary & Primary Head",
          command: "Off-tank Provoke during Secondary Head.",
          see: "Kaliya begins casting Secondary Head on the main tank",
          detail:
            "Secondary Head stuns and debuffs the main tank; Primary Head then kills that tank if it remains on them. Provoke after Secondary Head starts, not before it, to take the follow-up safely.",
          cues: ["tankbuster", "sequence"],
          roleNotes: {
            tank: "Both tanks share Resonate in front; the off-tank swaps only during Secondary Head.",
          },
          castBar: {
            abilityName: "Secondary Head",
            followupAbilityNames: ["Primary Head"],
            sourceIds: ["console-games-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-info"],
          },
        },
        {
          id: "nerve-gas",
          type: "mechanic",
          placement: "support",
          mechanicName: "Nerve Gas",
          command: "Move into the uncovered cone; do not cross the boss.",
          see: "Successive wide cone attacks cover most of the arena",
          detail:
            "Watch the first safe side, then keep using the open sector as the 90-degree and rear 180-degree cones resolve. In phase three, the first cone targets a random player, so tether pairs should move together rather than split around Kaliya.",
          cues: ["cleave", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-info"],
          },
        },
        {
          id: "nerve-cloud",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Nerve Cloud",
          command: "Mitigate and heal the first phase-three raidwide.",
          see: "Kaliya begins casting Nerve Cloud after the Nodes die",
          detail:
            "The first Nerve Cloud critically hits because Kaliya inherits Critical Strikes from the Nodes. At minimum item level, coordinate party mitigation and healing before it resolves; later casts repeat on a timer.",
          cues: ["raidwide"],
          castBar: {
            abilityName: "Nerve Cloud",
            sourceIds: ["console-games-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-info"],
          },
        },
        {
          id: "nanospore-jet",
          type: "mechanic",
          placement: "support",
          mechanicName: "Nanospore Jet",
          command: "Stay close to your tether; keep the pairs apart.",
          see: "Two close tethers link two pairs of players",
          detail:
            "A stretched tether repeatedly damages its pair and adds Vulnerability Up; overlapping the two pairs damages all four. If a tether partner dies, their partner dies too. Tanks are always tethered together, so the other pair can use the rear; otherwise put the two pairs on opposite sides.",
          cues: ["sequence", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-info"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "console-games-wiki",
      title: "The Final Coil of Bahamut - Turn 2",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Final_Coil_of_Bahamut_-_Turn_2",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxiv-info",
      title: "Final Coil of Bahamut Turn 2 Raid",
      url: "https://www.ffxivinfo.com/raids/final-coil-of-bahamut-turn2",
      kind: "article",
      author: "Xenor",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
