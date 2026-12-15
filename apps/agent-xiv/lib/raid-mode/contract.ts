import { z } from "zod";

import { raidGuideArtifactSchema } from "./schema";

export function getRaidGuideContract() {
  return {
    contractVersion: 4,
    guideSchemaVersion: 3,
    artifactJsonSchema: z.toJSONSchema(raidGuideArtifactSchema, {
      unrepresentable: "any",
    }),
    editorialRules: [
      "Lead with the highest-consequence reaction: what to notice, then what to do.",
      "Sparse is valid. Omit self-explanatory mechanics unless failure is unusually costly.",
      "Use stable Content Finder Condition, territory, BNpcName, and action identities; never invent IDs.",
      "When available, duty.bannerImageId must be the ContentFinderCondition.Image icon ID for that exact CFC row; omit it when unverified or zero.",
      "Use sequence for multi-encounter duties, single-boss for one fight, and phased-single-boss for one fight with materially different phases.",
      "Do not publish arena geometry until its orientation and coordinate frame are verified.",
      "Every included mechanic that uses a real, player-visible cast as a reaction cue must declare castBar with the exact cast name and evidence sources.",
      "Never infer castBar from castActionIds alone. Instant actions, uncast actions, phase labels, and mechanics whose useful cue is not the cast stay plain.",
      "Generated guides must be origin=generated, reviewState=unreviewed, and include generation provenance.",
    ],
    workflow: [
      "Read live Raid Mode state when available and establish stable duty/encounter identity.",
      "Research at least two independent practitioner sources when available, plus structured data for IDs.",
      "Rank candidate advice by consequence, reaction time, tell ambiguity, repetition, and role coverage.",
      "Build one portable artifact containing both the duty catalog entry and encounter guide.",
      "Validate the artifact, correct every issue, then publish it to Raid Mode.",
    ],
  } as const;
}
