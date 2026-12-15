import type { EncounterGuide } from "../types";

/**
 * This keeps the synced Extreme's lethal add check and visible positional reactions ahead of
 * rotation detail or party-specific maps.
 */
export const THOK_AST_THOK_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "thok-ast-thok-extreme-en-generated-1",
  dutyId: "cfc:87",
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
      id: "ravana",
      order: 10,
      kind: "boss",
      name: "Ravana",
      bossNameId: 3660,
      watch: {
        enterWhen: [{ type: "target", names: ["Ravana"], nameIds: [3660] }],
      },
      cards: [
        {
          id: "ravana-gana-kill-before-falling-laughter",
          type: "lead",
          placement: "lead",
          mechanicName: "Gana add check",
          command: "Kill each Gana before Falling Laughter finishes.",
          see: "Moon Ganas and Spirit Ganas appear after Ravana calls for souls of war",
          detail:
            "A Gana that completes the cast leaves a sword. Bloody Fuller uses every sword for an extra hit before Chandrahas, making the ultimate increasingly lethal.",
          cues: ["adds", "sequence"],
          castBar: {
            abilityName: "Falling Laughter",
            sourceIds: ["cgwiki", "eorzean-tavern"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern"],
          },
        },
        {
          id: "ravana-seeing-x-attack-open-side",
          type: "mechanic",
          placement: "support",
          mechanicName: "The Seeing X",
          command: "Move to the open side; do not hit a barrier.",
          see: "Ravana casts a Seeing variant and barriers cover three sides",
          detail:
            "The Seeing Right leaves Ravana's left open, The Seeing Left leaves his right open, and the Seeing Wings leaves his front open. Barrier contact damages, knocks back, and slows.",
          cues: ["sequence"],
          castBar: {
            abilityName: "the Seeing Right",
            alternateAbilityNames: ["the Seeing Left", "the Seeing Wings"],
            sourceIds: ["cgwiki", "eorzean-tavern"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern"],
          },
        },
        {
          id: "ravana-liberation-behind-then-follow-charges",
          type: "mechanic",
          placement: "support",
          mechanicName: "Liberation",
          command: "Stack behind him, then move around clone charges.",
          see: "Ravana begins Liberation, jumps away, then appears with clones",
          detail:
            "The opening blast leaves only directly behind Ravana safe. After his jump, identify the first clone and move around the edge away from its charge path; every hit gives a long stacking vulnerability.",
          cues: ["sequence", "lane"],
          castBar: {
            abilityName: "Liberation",
            sourceIds: ["cgwiki", "eorzean-tavern", "aspects-of-love"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "aspects-of-love"],
          },
        },
        {
          id: "ravana-pillars-use-surviving-fence",
          type: "mechanic",
          placement: "support",
          mechanicName: "Pillars of Heaven",
          command: "Get beside a surviving fence for the knockback.",
          see: "Ravana casts Pillars of Heaven after the outer fence breaks",
          detail:
            "This raidwide pushes the party and hits harder close to Ravana. A remaining fence stops the push; broken edges can throw players from the platform.",
          cues: ["knockback", "raidwide"],
          castBar: {
            abilityName: "Pillars of Heaven",
            sourceIds: ["cgwiki", "aspects-of-love"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "aspects-of-love"],
          },
        },
        {
          id: "ravana-surpanakha-pass-prey-to-tank",
          type: "mechanic",
          placement: "support",
          mechanicName: "Surpanakha",
          command: "Prey target, pass it to a tank and clear the cone.",
          see: "A player receives the Prey marker before Ravana repeatedly faces them",
          detail:
            "Ravana repeatedly attacks the marked target with a large frontal cone. Pass Prey over the tank, then keep every other player out of Ravana's facing direction.",
          cues: ["tankbuster", "cleave"],
          roleNotes: {
            tank: "Take the passed Prey, face Ravana away from the party, and mitigate the repeated cones.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern"],
          },
        },
        {
          id: "ravana-swift-liberation-numbered-markers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Swift Liberation",
          command: "Take your assigned number, then leave each charge path.",
          see: "Four players receive numbered blue sword markers during the cast",
          detail:
            "This needs preassigned positions. Ravana charges through the numbered targets in order and leaves damaging cross-shaped ground effects; regroup in the center after your charge passes.",
          cues: ["sequence", "spread"],
          castBar: {
            abilityName: "Swift Liberation",
            sourceIds: ["cgwiki", "eorzean-tavern"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition 87, BNpcName 3660, and Action sheet",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Thok ast Thok (Extreme)",
      url: "https://ffxiv.consolegameswiki.com/wiki/Thok_ast_Thok_%28Extreme%29",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "FFXIV Ravana Extreme Guide (Thok ast Thok EX) – Mechanics & Strategy",
      url: "https://eorzeantavern.com/thok-ast-thok-extreme/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "aspects-of-love",
      title: "Heavensward Extremes",
      url: "https://aspectsof.love/docs/ffxiv/extremes/heavens/",
      kind: "community",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
