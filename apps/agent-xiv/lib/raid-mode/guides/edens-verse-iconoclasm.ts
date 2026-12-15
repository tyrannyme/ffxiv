import type { EncounterGuide } from "../types";

/**
 * Covers normal-mode Eden's Verse: Iconoclasm (E7N). Lane order, colour matching, and portal
 * destinations are the durable reactions.
 */
export const EDENS_VERSE_ICONOCLASM_GUIDE = {
  schemaVersion: 3,
  id: "edens-verse-iconoclasm-en-generated-1",
  dutyId: "cfc:726",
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
      id: "idol-of-darkness",
      order: 10,
      kind: "boss",
      name: "the Idol of Darkness",
      bossNameId: 9298,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["the Idol of Darkness"],
            nameIds: [9298],
          },
        ],
      },
      cards: [
        {
          id: "words-of-night-colours",
          type: "lead",
          placement: "lead",
          mechanicName: "Words of Night",
          command: "Take the bird lane opposite your current colour.",
          see: "Your Astral or Umbral effect and white or purple birds",
          detail:
            "These lanes must be taken, not dodged. The opposite-colour hit swaps your effect, so read the new colour before the next wave. The wrong colour is usually fatal.",
          cues: ["lane", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "prima", "twinfinite"],
          },
        },
        {
          id: "words-of-motion-order",
          type: "mechanic",
          placement: "support",
          mechanicName: "Words of Motion",
          command: "Start in a late bird lane; move into the first cleared lane.",
          see: "Two bird clouds form, then two more in the remaining lanes",
          detail:
            "Birds sweep their lanes in spawn order. Avoid the first pair, then use the lane they just cleared before the later pair crosses it.",
          cues: ["lane", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "prima", "digital-trends", "twinfinite"],
          },
        },
        {
          id: "portal-followups",
          type: "mechanic",
          placement: "support",
          mechanicName: "Birds through portals",
          command: "Track each bird's portal colour and dodge its exit lane.",
          see: "A bird lane crosses a red or blue portal",
          detail:
            "A bird reappears from the matching-colour portal after its first pass. Keep the original lane order in mind: the portal exit is a later attack, not a new safe lane.",
          cues: ["lane", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "prima", "digital-trends"],
          },
        },
        {
          id: "away-with-thee",
          type: "mechanic",
          placement: "support",
          mechanicName: "Away with Thee",
          command: "Face so your linked portal lands somewhere safe.",
          see: "A linked voidgate pair appears around you",
          detail:
            "When the timer resolves, you teleport to the linked marker. Set its destination clear of the edge, bird lanes, and any imminent AoE; this later combines with meteor towers.",
          cues: ["sequence"],
          castActionIds: [19513],
          castBar: {
            abilityName: "Away with Thee",
            sourceIds: ["digital-trends", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "prima", "digital-trends", "twinfinite", "game-data"],
          },
        },
        {
          id: "idolatry-burn",
          type: "mechanic",
          placement: "support",
          mechanicName: "Idolatry",
          command: "Tanks take an add; burn both before Explosion.",
          see: "Two Idolatry adds appear after the Idol disperses",
          detail:
            "Keep handling the forced teleport and add AoEs, but prioritize finishing both adds. Their Explosion is a raid wipe if the burn phase lasts too long.",
          cues: ["adds", "sequence"],
          roleNotes: {
            tank: "Pick up one Idolatry each and keep it off the party.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "prima", "digital-trends"],
          },
        },
        {
          id: "black-smoke-towers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Black Smoke",
          command: "Aim your teleport so every meteor tower is soaked.",
          see: "Two meteor towers appear while Away with Thee is active",
          detail:
            "At least one player must land in each tower. Make the teleport destination solve the soak before its timer expires, while staying on the platform.",
          cues: ["sequence", "stack"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "prima", "digital-trends", "twinfinite"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "console-wiki",
      title: "Eden's Verse: Iconoclasm",
      url: "https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Verse%3A_Iconoclasm",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "prima",
      title: "Final Fantasy XIV: Shadowbringers – Eden's Verse: Iconoclasm Guide",
      url: "https://primagames.com/gaming/final-fantasy-xiv-eden-iconoclasm-guide",
      kind: "article",
      author: "Tim McDonald",
      revision: "2020-02-28",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "digital-trends",
      title: "FFXIV: Shadowbringers E7 raid guide: Fend off deadly origami birds",
      url: "https://www.digitaltrends.com/gaming/ffxiv-e7-normal-guide-edens-iconoclasm/",
      kind: "article",
      author: "Josh Brown",
      revision: "2020-05-10",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "twinfinite",
      title: "FFXIV: Eden's Verse Iconoclasm E7 Raid Guide",
      url: "https://twinfinite.net/guides/ffxiv-edens-verse-iconoclasm-e7-raid-guide/",
      kind: "article",
      author: "Zhiqing Wan",
      revision: "2020-02-20",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, TerritoryType, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
