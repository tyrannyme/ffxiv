import type { EncounterGuide } from "../types";

/** Covers CFC 762, the normal-mode Emerald Weapon trial. */
export const CASTRUM_MARINUM_GUIDE = {
  schemaVersion: 3,
  id: "castrum-marinum-en-generated-1",
  dutyId: "cfc:762",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "phased-single-boss",
  },
  sections: [
    {
      id: "emerald-weapon",
      order: 10,
      kind: "boss",
      name: "The Emerald Weapon",
      bossNameId: 9696,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["the Emerald Weapon"],
            nameIds: [9696],
          },
        ],
      },
      cards: [
        {
          id: "emerald-beam-follow-cones-and-rings",
          type: "lead",
          placement: "lead",
          mechanicName: "Emerald Beam",
          command: "Follow the rotating cones; step through ring gaps.",
          see: "Front-and-rear cones begin rotating after a point-blank circle",
          detail:
            "Stay near the middle, move with the cones, and step between the outward rings. Do not run outward after the first center ring clears: the rotating cones catch that path.",
          cues: ["cleave", "sequence"],
          castActionIds: [21802, 21803, 21804, 21805, 21806, 21807, 21808, 21809],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamepur", "hungrychad", "game-data"],
          },
        },
        {
          id: "magitek-magnetism-read-mine-movement",
          type: "mechanic",
          placement: "support",
          mechanicName: "Magitek Magnetism",
          command: "Read the tethered mines, then take the safe side.",
          see: "Three large mine circles appear; two mines gain + or − tethers",
          detail:
            "Like signs push mines apart and unlike signs pull them together. Use their eventual positions, plus the untethered mine, to choose the unmarked safe area before the explosions.",
          cues: ["sequence"],
          castActionIds: [21908, 21909],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamepur", "hungrychad", "game-data"],
          },
        },
        {
          id: "split-drop-down-aim-knockback",
          type: "mechanic",
          placement: "support",
          mechanicName: "Split → Drop-Down",
          command: "Stand by the blue circle; aim the knockback inward.",
          see: "After Split and Sidescathe, a large blue circle marks the floor",
          detail:
            "First take the unmarked half for Sidescathe. Then stand near the blue circle's edge so the push sends you across the arena, not over its lethal edge; knockback immunity also works.",
          cues: ["knockback", "cleave"],
          castActionIds: [21818, 21819, 21823, 21824, 21825, 21826],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamepur", "hungrychad", "game-data"],
          },
        },
        {
          id: "primus-terminus-aim-pushback",
          type: "mechanic",
          placement: "support",
          mechanicName: "Primus Terminus Est",
          command: "Aim your arrow through an open lane away from the wall.",
          see: "Three players get blue directional arrows as circles appear on one side",
          detail:
            "Separate the marked players, keep the pushback lane clear of unmarked allies, and point away from both the glowing wall and the circles so no one is launched into either.",
          cues: ["knockback", "lane"],
          castActionIds: [21858],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamepur", "hungrychad", "game-data"],
          },
        },
        {
          id: "secundus-terminus-preserve-center",
          type: "mechanic",
          placement: "support",
          mechanicName: "Secundus Terminus Est",
          command: "Place + and × lines at the edge; keep center open.",
          see: "Everyone receives a white + or × marker",
          detail:
            "Your marker's shape becomes line AoEs from your position. Spread their origins around the arena rather than randomizing them through the middle; this leaves a broad central safe area after they fire.",
          cues: ["spread", "lane"],
          castActionIds: [21863],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamepur", "game-data"],
          },
        },
        {
          id: "tertius-terminus-use-last-swords",
          type: "mechanic",
          placement: "support",
          mechanicName: "Tertius Terminus Est",
          command: "Start at the last swords, then follow cleared space.",
          see: "Three pairs of swords land one pair after another",
          detail:
            "The pairs resolve in their landing order after all have appeared. Stand where the last pair will fire, then move into each earlier pair's cleared space before your current area detonates.",
          cues: ["sequence", "lane"],
          castActionIds: [21867],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamepur", "hungrychad", "game-data"],
          },
        },
        {
          id: "fire-away-follow-missing-soldier",
          type: "mechanic",
          placement: "support",
          mechanicName: "Legio Phantasmatis → Fire Away",
          command: "Follow the lane with the missing soldier.",
          see: "Black Wolf's Image and three soldier firing lines form",
          detail:
            "A tank picks up the image. Find the first line's front gap, then sidestep to the next line's missing-soldier lane as each volley fires; keep attacking the image because its damage transfers to Emerald Weapon.",
          cues: ["adds", "lane"],
          roleNotes: {
            tank: "Pick up Black Wolf's Image immediately and keep it controlled while the party follows the firing lanes.",
          },
          castActionIds: [21849, 21854],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamepur", "hungrychad", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Castrum Marinum",
      url: "https://ffxiv.consolegameswiki.com/wiki/Castrum_Marinum",
      kind: "wiki",
      revision: "retrieved-2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamepur",
      title: "How to beat Emerald Weapon (Normal) in Final Fantasy XIV",
      url: "https://www.gamepur.com/guides/how-to-beat-emerald-weapon-normal-in-final-fantasy-xiv",
      kind: "article",
      author: "Chanel Ferguson",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "hungrychad",
      title: "The Emerald Weapon (Normal) Guide – Final Fantasy XIV",
      url: "https://www.hungrychad.com/2020/12/final-fantasy-xiv-emerald-weapon-normal-guide.html",
      kind: "article",
      author: "Chad",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: CFC 762, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
