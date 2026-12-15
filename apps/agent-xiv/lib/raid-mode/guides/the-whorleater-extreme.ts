import type { EncounterGuide } from "../types";

/**
 * Covers CFC 73 only: The Whorleater (Extreme), not the Normal, Hard, or Unreal versions of the
 * encounter.
 */
export const THE_WHORLEATER_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "the-whorleater-extreme-en-generated-1",
  dutyId: "cfc:73",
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
      id: "leviathan-extreme",
      order: 10,
      kind: "boss",
      name: "Leviathan",
      watch: {
        // CFC 73's exact Leviathan BNpcName candidate is not yet disambiguated.
        enterWhen: [{ type: "target", names: ["Leviathan"] }],
      },
      cards: [
        {
          id: "dives-and-tilts-stay-on-deck",
          type: "lead",
          placement: "lead",
          mechanicName: "Spinning Dive → Body Slam",
          command: "Clear the dive lane, then stand far from Leviathan.",
          see: "A water spout marks Leviathan's approach from an edge",
          detail:
            "The spout tells you which path the dive will cross; move clear, then reset for the following tilt on the side farthest from Leviathan. After the first Tidal Wave, the railings are gone, so either knockback can throw you overboard.",
          cues: ["lane", "knockback"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "lodestone-guide"],
          },
        },
        {
          id: "gyre-spumes-converter-before-tidal-wave",
          type: "mechanic",
          placement: "support",
          mechanicName: "Gyre Spumes → Converter → Tidal Wave",
          command: "Kill Gyre Spumes; activate the Converter after the dive.",
          see: "Four yellow Gyre Spumes appear and Leviathan dives north or south",
          detail:
            "Gyre Spumes drain the Elemental Converter, so kill them with time for it to recharge. After the north/south Spinning Dive, use the Converter's shield before Tidal Wave; missing its activation wipes the party. The first use also removes the railings.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "lodestone-guide"],
          },
        },
        {
          id: "dangerous-sahagin-first",
          type: "mechanic",
          placement: "support",
          mechanicName: "Wavetooth Sahagin",
          command: "Kill Wavetooth first; stay out of its puddles.",
          see: "A Wavetooth Sahagin joins the platform",
          detail:
            "Its Dreadwash inflicts Hysteria, and its later puddles do the same. Hysteria is especially dangerous once rails are gone because it can run players off the deck. Kill Wavespine Sahagin next to prevent their puddles and paralysis from compounding the movement check.",
          cues: ["adds", "poison"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "lodestone-guide"],
          },
        },
        {
          id: "head-tail-reflect-and-briny-mirror",
          type: "mechanic",
          placement: "support",
          mechanicName: "Head, Tail, and Briny Mirror",
          command: "Use physical ranged on tail and magic on head.",
          see: "Leviathan's head and tail are both targetable",
          detail:
            "The head reflects physical-ranged damage; the tail reflects magic. Keep the head faced away for Dread Tide and share Tail Whip. The tail tank receives Briny Mirror: have one healer handle that tank at a time, then swap healers before Briny Veil makes casting impossible.",
          cues: ["cleave", "tankbuster"],
          roleNotes: {
            tank: "Hold one end each; face the head away and bring the tail's shared hit to the group.",
            healer: "Do not both repeatedly heal the Briny Mirror tank; rotate responsibility.",
            ranged: "Physical ranged attack tail; magical ranged attack head.",
            caster: "Attack the head; the tail reflects magic damage.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "lodestone-guide"],
          },
        },
        {
          id: "wave-spumes-tanks-separate-burst",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Wave Spumes",
          command: "Tanks claim them and separate before they burst.",
          see: "Four blue Wave Spumes tether to the platform",
          detail:
            "They tether to their first attacker and later explode for proximity damage. Tanks take their tethers to separate corners and mitigate the burst while everyone else stays far away; keep watching for the following dive and Tidal Wave.",
          cues: ["adds", "proximity"],
          roleNotes: {
            tank: "Touch the assigned Spumes, separate from the other tank, and mitigate the detonation.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "lodestone-guide"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Whorleater (Extreme)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Whorleater_(Extreme)",
      kind: "wiki",
      revision: "retrieved-2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxivinfo",
      title: "Leviathan (Extreme) Trial",
      url: "https://www.ffxivinfo.com/trials/leviathan-extreme",
      kind: "article",
      author: "Xenor",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "lodestone-guide",
      title: "Mentor Roulette Macros — ARR Extremes: Leviathan Extreme",
      url: "https://na.finalfantasyxiv.com/lodestone/character/41205131/blog/5298901/",
      kind: "community",
      author: "Peregrine Waster",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: CFC 73 and Leviathan BNpcName candidates",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
