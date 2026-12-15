import type { EncounterGuide } from "../types";

/**
 * Covers CFC 89 (Extreme, level synced). The only verified tracking identity is Bismarck; phase
 * actors and casts remain editorial cues, not watchers, because the authoring packet has no
 * CFC-specific encounter module.
 */
export const THE_LIMITLESS_BLUE_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "the-limitless-blue-extreme-en-generated-1",
  dutyId: "cfc:89",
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
      id: "bismarck",
      order: 10,
      kind: "boss",
      name: "Bismarck",
      bossNameId: 3649,
      watch: {
        enterWhen: [{ type: "target", names: ["Bismarck"], nameIds: [3649] }],
      },
      cards: [
        {
          id: "field-generator-cetacean-rage",
          type: "lead",
          placement: "lead",
          mechanicName: "Cetacean Rage",
          command: "Use the Field Generator as Bismarck dives.",
          see: "Bismarck dips beneath the island before the ram",
          detail:
            "Assign a player before the pull. Activating the generator just before Cetacean Rage protects Island Integrity; the generator is only available for the first ram, and losing the island wipes the party.",
          cues: ["raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "blue-mage-guild"],
          },
        },
        {
          id: "dragonkillers-carapace-turbulence",
          type: "mechanic",
          placement: "support",
          mechanicName: "Dragonkillers → Carapace",
          command: "Fire both cannons; burn the Carapace, then leave.",
          see: "The Dragonkillers become available",
          detail:
            "Assign the two cannon users before the pull: they disable after roughly ten seconds. Board after both fire; the Carapace is only vulnerable on Bismarck. Turbulence stacks while aboard, so leave when he shudders and do not reboard with lingering stacks.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "blue-mage-guild", "aspects-of-love"],
          },
        },
        {
          id: "sanuwas-separate-opposite-debuff",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ul'sanuwa and So'sanuwa",
          command: "Separate them; attack the opposite color to your debuff.",
          see: "The blue and green Sanuwas appear and give color debuffs",
          detail:
            "Tanks keep the pair apart and face their cleaves away. Dead Water/Wind reflects damage when you attack the same-color Sanuwa; tanks may need to swap if their debuff is wrong. Defeat both before Bismarck returns to wipe the party.",
          cues: ["adds", "sequence"],
          roleNotes: {
            tank: "Take one Sanuwa each; separate them and swap if your color is wrong.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "blue-mage-guild", "aspects-of-love"],
          },
        },
        {
          id: "showers-sharp-gust-rain-storm",
          type: "mechanic",
          placement: "support",
          mechanicName: "Showers: Sharp Gust → Rain Storm",
          command: "Move center for the knockback; return there for the donut.",
          see: "Dark-yellow clouds and Showers weather",
          detail:
            "Avoid the blue ground AoEs first. Sharp Gust knocks outward from the island's center; Rain Storm follows as a center donut, so immediately return to the center. Keep Vapor Bubbles from surviving this sequence.",
          cues: ["knockback", "donut"],
          castBar: {
            abilityName: "Sharp Gust",
            followupAbilityNames: ["Rain Storm"],
            sourceIds: ["consolegameswiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "blue-mage-guild", "aspects-of-love"],
          },
        },
        {
          id: "rain-primal-tears-deep-draught",
          type: "mechanic",
          placement: "support",
          mechanicName: "Rain: Primal Tears → Deep Draught",
          command: "Get out of center and kill every Vapor Bubble.",
          see: "Grey clouds and Rain weather",
          detail:
            "Primal Tears heavily damages the center and applies Vulnerability Up. Deep Draught greatly empowers any surviving Vapor Bubbles, so kill them immediately after moving clear.",
          cues: ["adds", "proximity"],
          castBar: {
            abilityName: "Primal Tears",
            followupAbilityNames: ["Deep Draught"],
            sourceIds: ["consolegameswiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "aspects-of-love"],
          },
        },
        {
          id: "thunderstorms-lightning-bolt-thunderhead",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Thunderstorms: Lightning Bolt → Thunderhead",
          command: "Spread out and leave the Vapor Bubbles alive.",
          see: "Purple clouds and Thunderstorms weather",
          detail:
            "Lightning Bolt targets several players, so do not overlap. Thunderhead destroys surviving bubbles; if none remain, its heavier strikes hit players instead.",
          cues: ["spread", "adds"],
          castBar: {
            abilityName: "Lightning Bolt",
            followupAbilityNames: ["Thunderhead"],
            sourceIds: ["consolegameswiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "aspects-of-love"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV datamining: CFC 89, TerritoryType 447, and BNpcName 3649",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "consolegameswiki",
      title: "The Limitless Blue (Extreme)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Limitless_Blue_(Extreme)",
      kind: "wiki",
      revision: "oldid 1490482",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "blue-mage-guild",
      title: "The Limitless Blue (Extreme) — Mightier Than the Expanse reclear",
      url: "https://bluemageguild.wordpress.com/2020/06/10/week-of-6-9-2020-blue-log-the-limitless-blue-extreme-mightier-than-the-expanse-reclear/",
      kind: "community",
      author: "kvasir369",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "aspects-of-love",
      title: "Heavensward Extremes — The Limitless Blue",
      url: "https://aspectsof.love/docs/ffxiv/extremes/heavens/",
      kind: "community",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
