import type { EncounterGuide } from "../types";

/**
 * Covers CFC 78 only: The Striking Tree (Extreme), not the Hard trial or any later Unreal version.
 * The single boss surface remains useful through the add check because no stable phase signal is
 * verified.
 */
export const THE_STRIKING_TREE_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "the-striking-tree-extreme-en-generated-1",
  dutyId: "cfc:78",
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
      id: "ramuh",
      order: 10,
      kind: "boss",
      name: "Ramuh",
      watch: {
        enterWhen: [{ type: "target", names: ["Ramuh"] }],
      },
      cards: [
        {
          id: "surge-protection-tank-swaps",
          type: "lead",
          placement: "lead",
          mechanicName: "Surge Protection → Shock Strike",
          command: "Off-tank take 3 orbs, gain Surge, then Provoke.",
          see: "Lightning Orbs remain after Thunderstorm",
          detail:
            "Three orbs grant Surge Protection; the highest-enmity tank needs it before the uncast Shock Strike. Trade aggro again before that protection expires. Do not spend every orb: the tethered pair also needs three, and a fourth orb on a protected player reduces incoming healing.",
          cues: ["tankbuster", "sequence"],
          roleNotes: {
            tank: "Announce the next three-orb swap; keep Ramuh and Shock Strike away from the party.",
            healer:
              "Prioritize the active tank after Shock Strike and watch for reduced healing from extra orbs.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "ffxivguild", "game-data"],
          },
        },
        {
          id: "chaotic-strike-chaos-rescue",
          type: "mechanic",
          placement: "support",
          mechanicName: "Chaotic Strike → Chaos rescue",
          command: "Hit the immobilized pair with one Thunderstorm.",
          see: "Two players receive orange crosshairs, then become immobilized",
          detail:
            "Marked players should meet at the party's agreed rescue point. A Thunderstorm circle from one teammate clears Chaos before they walk into Ramuh's Thunderspark; overlapping two or more circles on them can be lethal. Rescue a marked off-tank immediately.",
          cues: ["spread", "sequence"],
          roleNotes: {
            healer:
              "Use one rescue circle only; avoid overlapping the trapped players with other circles.",
            ranged:
              "Be ready to take the rescue circle if your assigned player receives Thunderstorm.",
            caster:
              "Be ready to take the rescue circle if your assigned player receives Thunderstorm.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "ffxivguild"],
          },
        },
        {
          id: "grey-arbiters-judgment-bolt",
          type: "mechanic",
          placement: "support",
          mechanicName: "Grey Arbiters",
          command: "Kill all six Arbiters before Judgment Bolt.",
          see: "Six Grey Arbiters appear around the arena",
          detail:
            "This is the add damage check: any surviving Arbiter makes Judgment Bolt a party wipe. Keep handling tank protection and Chaos rescues while burning them; do not sacrifice players to force add damage.",
          cues: ["adds", "raidwide"],
          roleNotes: {
            tank: "Keep Ramuh turned away while the party burns the add ring.",
            healer: "Continue rescue and active-tank coverage during the add check.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "ffxivguild"],
          },
        },
        {
          id: "rolling-thunder-tether-break",
          type: "mechanic",
          placement: "support",
          mechanicName: "Rolling Thunder",
          command: "Tethered pair stop actions; one takes 3 orbs.",
          see: "A lightning tether links two non-main-tank players",
          detail:
            "Actions damage the tethered players and the damage escalates. Have only one of them collect three orbs to gain Surge Protection, break the tether, and clear both debuffs. Keep enough orbs reserved for the next tank swap.",
          cues: ["sequence"],
          roleNotes: {
            healer:
              "Avoid routine casts while tethered; use only emergency healing until the break.",
            tank: "If tethered while off-tank, resolve it without consuming the next active tank's three-orb set.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "ffxivguild"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Striking Tree (Extreme)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Striking_Tree_(Extreme)",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxivinfo",
      title: "Ramuh (Extreme) Trial",
      url: "https://www.ffxivinfo.com/trials/ramuh-extreme",
      kind: "article",
      author: "Xenor",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxivguild",
      title: "FFXIV Ramuh Extreme Mode (The Striking Tree)",
      url: "https://ffxivguild.com/ffxiv-ramuh-ex-extreme-mode-the-striking-tree/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: CFC 78, Ramuh, actions, and statuses",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
