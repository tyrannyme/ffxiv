import type { EncounterGuide } from "../types";

/** Sparse reaction-first guide for the level 83 Endwalker story trial. */
export const THE_DARK_INSIDE_GUIDE = {
  schemaVersion: 3,
  id: "the-dark-inside-en-generated-1",
  dutyId: "cfc:802",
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
      id: "zodiark",
      order: 10,
      kind: "boss",
      name: "Zodiark",
      bossNameId: 10456,
      watch: {
        enterWhen: [{ type: "target", names: ["Zodiark"], nameIds: [10456] }],
      },
      cards: [
        {
          id: "astral-flow-rotate-safe-spot",
          type: "lead",
          placement: "lead",
          mechanicName: "Astral Flow",
          command: "Pre-position for the safe spot after the rotation.",
          see: "Paradeigma hazards are out and arrows show the floor's rotation",
          detail:
            "You are held in place while the floor turns 90 degrees, but the snakes or behemoths turn with it. Choose a position that will be safe after their new orientation, then move once the bind ends.",
          cues: ["sequence"],
          castActionIds: [26210, 26211],
          castBar: {
            abilityName: "Astral Flow",
            sourceIds: ["cgwiki", "icy-veins"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "gamer-guides"],
          },
        },
        {
          id: "exoterikos-read-rune",
          type: "mechanic",
          placement: "support",
          mechanicName: "Exoterikos",
          command: "Read the rune: triangle north/south; square opposite.",
          see: "A colored beam points to a triangle or square rune at an edge",
          detail:
            "The triangle fires a broad cone from its edge and leaves the two side strips safe. The square covers its half of the arena, so cross to the other half.",
          cues: ["lane"],
          castActionIds: [26561],
          castBar: {
            abilityName: "Exoterikos",
            sourceIds: ["cgwiki", "gamer-guides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "gamer-guides"],
          },
        },
        {
          id: "phlegeton-keep-moving",
          type: "mechanic",
          placement: "support",
          mechanicName: "Phlegethon",
          command: "Keep moving until all three ground waves resolve.",
          see: "Small AoEs begin appearing beneath each player",
          detail:
            "Each wave follows your current position. Keep a clear path and avoid running through the group while the three waves chase you.",
          cues: ["sequence", "spread"],
          castActionIds: [26603],
          castBar: {
            abilityName: "Phlegethon",
            sourceIds: ["cgwiki", "gamer-guides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "gamer-guides"],
          },
        },
        {
          id: "styx-stack-and-mitigate",
          type: "mechanic",
          placement: "support",
          mechanicName: "Styx",
          command: "Stack on the marked player through every hit.",
          see: "A large stack marker appears on one player",
          detail:
            "Styx hits the stack repeatedly and heavily. Arrive promptly and stay together for the full sequence; tanks mitigate and healers prepare sustained party healing.",
          cues: ["stack", "sequence"],
          castActionIds: [26611],
          castBar: {
            abilityName: "Styx",
            sourceIds: ["icy-veins", "gamer-guides"],
          },
          roleNotes: {
            tank: "Use party mitigation; this multi-hit stack is heavy.",
            healer: "Plan sustained party healing through the whole stack.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamer-guides", "cgwiki"],
          },
        },
        {
          id: "kokytos-recover",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Kokytos",
          command: "Restore the party from 1 HP before the next mechanic.",
          see: "Zodiark begins the Kokytos cast",
          detail:
            "Kokytos reduces every party member to 1 HP. It is not immediately followed by damage, but heal the party promptly before later attacks overlap it.",
          cues: ["raidwide"],
          castActionIds: [27744],
          castBar: {
            abilityName: "Kokytos",
            sourceIds: ["cgwiki", "icy-veins"],
          },
          roleNotes: {
            healer: "Use a party heal after the opening cast and whenever it repeats.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "gamer-guides"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: The Dark Inside",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/6eed2137942/",
      kind: "official",
      author: "Square Enix",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Dark Inside",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Dark_Inside",
      kind: "wiki",
      revision: "oldid 1439269",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "The Dark Inside Quick Trial Tips and Guide",
      url: "https://www.icy-veins.com/ffxiv/the-dark-inside-quick-trial-tips-and-guide",
      kind: "article",
      author: "Lyra",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-guides",
      title: "Zodiark Trial — The Dark Inside",
      url: "https://www.gamerguides.com/final-fantasy-xiv-endwalker/guide/trials/story/zodiark-trial-the-dark-inside",
      kind: "article",
      author: "Matt Chard",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
