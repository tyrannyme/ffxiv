import type { EncounterGuide } from "../types";

/**
 * Covers normal-mode Eden's Verse: Refulgence (E8N). The high-consequence, visible reactions are
 * intentionally sparse pending live review.
 */
export const EDENS_VERSE_REFULGENCE_GUIDE = {
  schemaVersion: 3,
  id: "edens-verse-refulgence-en-generated-1",
  dutyId: "cfc:728",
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
      id: "shiva",
      order: 10,
      kind: "boss",
      name: "Shiva",
      bossNameId: 9353,
      watch: {
        enterWhen: [{ type: "target", names: ["Shiva"], nameIds: [2994, 9353] }],
      },
      cards: [
        {
          id: "redress-look-away",
          type: "lead",
          placement: "lead",
          mechanicName: "Redress",
          command: "Turn away before the form change resolves.",
          see: "Shiva begins casting Redress while in ice form",
          detail:
            "Looking at the ice-to-holy change stuns you. Later Redresses can also leave Thin Ice, so set up your next movement before sliding begins.",
          cues: ["sequence"],
          castBar: {
            abilityName: "Redress",
            sourceIds: ["cgwiki", "prima", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "prima", "game-data"],
          },
        },
        {
          id: "frost-thin-ice",
          type: "mechanic",
          placement: "support",
          mechanicName: "Biting Frost / Driving Frost",
          command: "Slide behind Biting; slide to the front or sides for Driving.",
          see: "Thin Ice is active and Shiva uses Biting Frost or Driving Frost",
          detail:
            "Biting Frost covers Shiva's front and flanks; Driving Frost hits behind her. Do not slide over the unrailed edge.",
          cues: ["cleave", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "prima", "twinfinite", "game-data"],
          },
        },
        {
          id: "frigid-marks",
          type: "mechanic",
          placement: "support",
          mechanicName: "Frigid Stone / Frigid Water",
          command: "Put proximity marks outside; spread circle marks through center.",
          see: "Four ice circles appear with proximity and personal AoE markers",
          detail:
            "The ice-circle pattern leaves central room for the personal AoEs. Keep the proximity blasts at the edge and avoid overlapping either marker type.",
          cues: ["proximity", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "prima"],
          },
        },
        {
          id: "mirror-copy",
          type: "mechanic",
          placement: "support",
          mechanicName: "Mirror, Mirror",
          command: "Dodge Shiva's attack, then dodge the mirrors' copy.",
          see: "Mirrors appear around the arena before Shiva repeats a form attack",
          detail:
            "Mirrors replay the next Frost or Kick attack after Shiva. Keep their positions in view and use the same attack's safe space a second time.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "prima", "twinfinite", "game-data"],
          },
        },
        {
          id: "reflection-adds",
          type: "mechanic",
          placement: "support",
          mechanicName: "Flood of Light",
          command: "Kill incoming aether and take crystal tethers.",
          see: "The party splits onto small platforms with adds heading for the crystal",
          detail:
            "Stop every add from reaching the center. When an add tethers to the crystal, a player must take the tether; a full Flood of Light gauge wipes the raid.",
          cues: ["adds"],
          roleNotes: {
            healer: "Expect continuing unavoidable damage while handling the add waves.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "twinfinite"],
          },
        },
        {
          id: "endless-ice-age",
          type: "mechanic",
          placement: "support",
          mechanicName: "Endless Ice Age",
          command: "Burn down Ice Veil before the cast finishes.",
          see: "Ryne is frozen and Endless Ice Age begins charging",
          detail:
            "This final DPS check ends the raid if the ice containing Ryne survives the cast.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "prima", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Eden's Verse: Refulgence",
      url: "https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Verse%3A_Refulgence",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "prima",
      title: "Final Fantasy XIV: Shadowbringers – Eden's Verse: Refulgence guide",
      url: "https://primagames.com/gaming/final-fantasy-xiv-eden-verse-refulgence-guide",
      kind: "article",
      author: "Prima Games",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "twinfinite",
      title: "FFXIV: Eden's Verse Refulgence E8 Raid Guide",
      url: "https://twinfinite.net/guides/ffxiv-edens-verse-refulgence-e8-raid-guide/",
      kind: "article",
      author: "Twinfinite",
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
