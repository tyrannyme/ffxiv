import type { EncounterGuide } from "../types";

/**
 * The transition add check and post-transition knockback are the consequential, visible reactions;
 * uncertain geometry is omitted.
 */
export const THOK_AST_THOK_HARD_GUIDE = {
  schemaVersion: 3,
  id: "thok-ast-thok-hard-en-generated-1",
  dutyId: "cfc:86",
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
          mechanicName: "Gana transition",
          command: "Kill Moon Ganas, then Spirit Ganas, before Falling Laughter.",
          see: "Moon Ganas and Spirit Ganas spawn around Ravana",
          detail:
            "A Gana that finishes Falling Laughter leaves a sword. Each sword adds another Laughing Moon hit before Chandrahas, and several swords can wipe the party.",
          cues: ["adds", "sequence"],
          castBar: {
            abilityName: "Falling Laughter",
            sourceIds: ["cgwiki", "thonky", "eorzean-tavern"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "eorzean-tavern"],
          },
        },
        {
          id: "ravana-slaughter-spread-after-cross",
          type: "mechanic",
          placement: "support",
          mechanicName: "Slaughter",
          command: "Take purple circles to separate corners after the cross.",
          see: "Slaughter's cross-shaped fire appears and two players gain large purple circles",
          detail:
            "Wait for the cross to resolve, then use its brief gap to separate the circles. Keep everyone else out of both circles and off the lingering fire.",
          cues: ["spread", "sequence"],
          castBar: {
            abilityName: "Slaughter",
            sourceIds: ["cgwiki", "ffxiv-pocket-guide", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxiv-pocket-guide", "thonky"],
          },
        },
        {
          id: "ravana-pillars-use-remaining-wall",
          type: "mechanic",
          placement: "support",
          mechanicName: "Pillars of Heaven",
          command: "Stand by an intact wall; let the knockback hit it.",
          see: "Ravana casts Pillars of Heaven after gaps open in the outer wall",
          detail:
            "The raidwide knockback can throw you from the platform through a broken section. A remaining fence stops the push; being farther from Ravana also reduces the hit.",
          cues: ["knockback", "raidwide"],
          castBar: {
            abilityName: "Pillars of Heaven",
            sourceIds: ["ffxiv-pocket-guide", "thonky", "eorzean-tavern"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["ffxiv-pocket-guide", "thonky", "eorzean-tavern"],
          },
        },
        {
          id: "ravana-surpanakha-bait-away",
          type: "mechanic",
          placement: "support",
          mechanicName: "Surpanakha",
          command: "Marked player, bait the repeated lines away from the party.",
          see: "A red target marker appears over a player",
          detail:
            "Ravana repeatedly sends linear attacks at the marked player, often the off-tank. Keep the line clear of the party and mitigate the repeated damage.",
          cues: ["lane", "tankbuster"],
          roleNotes: {
            tank: "The off-tank is commonly marked; move away before the repeated hits begin and use mitigation.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "eorzean-tavern"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition 86 and BNpcName row 3660",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Thok ast Thok (Hard)",
      url: "https://consolegameswiki.com/wiki/Thok_ast_Thok_%28Hard%29",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxiv-pocket-guide",
      title: "Thok ast Thok (Hard)",
      url: "https://ffxiv.guide/hw/ravana",
      kind: "community",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "Thok ast Thok (Hard) - Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/thok-ast-thok-hard",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "Thok ast Thok (Hard)",
      url: "https://eorzeantavern.com/thok-ast-thok-hard/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
