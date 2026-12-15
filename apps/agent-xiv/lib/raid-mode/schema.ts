import { z } from "zod";

const dutyIdSchema = z.templateLiteral(["cfc:", z.number().int().positive()]);

const playerRoleSchema = z.enum(["tank", "healer", "melee", "ranged", "caster"]);
const roleNoteSchema = z.partialRecord(playerRoleSchema, z.string().min(1));

const mechanicCueSchema = z.enum([
  "adds",
  "cleave",
  "donut",
  "knockback",
  "lane",
  "line-stack",
  "poison",
  "proximity",
  "push",
  "raidwide",
  "sequence",
  "spread",
  "stack",
  "tankbuster",
]);

const raidActorTokenSchema = z.enum([
  "boss",
  "add",
  "turret",
  "player",
  "tank",
  "healer",
  "melee",
  "ranged",
  "caster",
]);

const raidMarkerTokenSchema = z.enum([
  "attack1",
  "attack2",
  "attack3",
  "attack4",
  "bind1",
  "ignore1",
  "tankbuster",
  "waymark_a",
  "waymark_b",
  "waymark_c",
  "waymark_d",
  "waymark_1",
  "waymark_2",
  "waymark_3",
  "waymark_4",
  "shape_circle",
  "shape_cross",
  "shape_square",
  "shape_triangle",
]);

const arenaCoord = z.number().min(0).max(100);

const arenaZoneSchema = z.object({
  id: z.string().min(1),
  kind: z.enum(["danger", "safe", "poison", "lane", "knock"]),
  x: arenaCoord,
  y: arenaCoord,
  w: z.number().positive().max(100),
  h: z.number().positive().max(100),
  rotate: z.number().optional(),
  pattern: z.enum(["hatch", "solid", "dashed", "blur"]).optional(),
  label: z.string().min(1).optional(),
});

const arenaActorSchema = z.object({
  id: z.string().min(1),
  token: raidActorTokenSchema,
  x: arenaCoord,
  y: arenaCoord,
  fake: z.boolean().optional(),
  facing: z.enum(["n", "e", "s", "w"]).optional(),
  label: z.string().min(1).optional(),
});

const arenaMarkerSchema = z.object({
  id: z.string().min(1),
  marker: raidMarkerTokenSchema,
  x: arenaCoord,
  y: arenaCoord,
});

const arenaCalloutSchema = z.object({
  id: z.string().min(1),
  text: z.string().min(1).max(24),
  x: arenaCoord,
  y: arenaCoord,
});

const arenaArrowSchema = z.object({
  id: z.string().min(1),
  x: arenaCoord,
  y: arenaCoord,
  facing: z.enum(["n", "e", "s", "w"]),
  tone: z.enum(["neutral", "safe", "danger"]).optional(),
});

const encounterVisualSchema = z.object({
  kind: z.literal("arena"),
  bounds: z.enum(["square", "rect"]),
  aspect: z.number().positive().max(2).optional(),
  zones: z.array(arenaZoneSchema).optional(),
  actors: z.array(arenaActorSchema).optional(),
  markers: z.array(arenaMarkerSchema).optional(),
  arrows: z.array(arenaArrowSchema).optional(),
  callouts: z.array(arenaCalloutSchema).optional(),
  caption: z.string().min(1),
});

const dutyCatalogEntrySchema = z.object({
  schemaVersion: z.literal(1),
  id: dutyIdSchema,
  cfcId: z.number().int().positive(),
  bannerImageId: z.number().int().positive().optional(),
  territoryIds: z.array(z.number().int().positive()),
  name: z.string().min(1),
  expansion: z.string().min(1),
  contentType: z.enum([
    "dungeon",
    "trial",
    "raid",
    "alliance-raid",
    "ultimate",
    "criterion",
    "other",
  ]),
  difficulty: z.enum(["normal", "hard", "extreme", "chaotic", "savage", "ultimate"]),
  level: z.number().int().positive().optional(),
  itemLevel: z.number().int().nonnegative().optional(),
});

const guideSourceSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  url: z.url(),
  kind: z.enum(["official", "wiki", "game-data", "code", "video", "article", "community"]),
  author: z.string().min(1).optional(),
  revision: z.string().min(1).optional(),
  retrievedAt: z.iso.datetime(),
});

const guideCardTrustSchema = z.object({
  facts: z.enum(["verified", "corroborated", "unverified"]),
  editorial: z.enum(["ai-synthesized", "player-reviewed", "author-override"]),
  confidence: z.enum(["high", "medium", "low"]),
  sourceIds: z.array(z.string().min(1)),
  sticky: z.boolean().optional(),
});

const guideCardBase = {
  id: z.string().min(1),
  placement: z.enum(["lead", "support", "reference"]),
  command: z.string().min(1).max(120),
  see: z.string().min(1).max(120).optional(),
  detail: z.string().min(1).max(360).optional(),
  cues: z.array(mechanicCueSchema).min(1).max(2).optional(),
  roleNotes: roleNoteSchema.optional(),
  visual: encounterVisualSchema.optional(),
  castBar: z
    .object({
      abilityName: z.string().min(1).max(80),
      alternateAbilityNames: z.array(z.string().min(1).max(80)).min(1).max(3).optional(),
      followupAbilityNames: z.array(z.string().min(1).max(80)).min(1).max(3).optional(),
      sourceIds: z.array(z.string().min(1)).min(1),
    })
    .superRefine((castBar, context) => {
      const abilityNames = [
        castBar.abilityName,
        ...(castBar.alternateAbilityNames ?? []),
        ...(castBar.followupAbilityNames ?? []),
      ];
      if (new Set(abilityNames).size !== abilityNames.length) {
        context.addIssue({
          code: "custom",
          message: "Cast-bar ability names must be unique.",
        });
      }
    })
    .optional(),
  trust: guideCardTrustSchema,
};

const guideCardSchema = z.discriminatedUnion("type", [
  z.object({
    ...guideCardBase,
    type: z.literal("lead"),
    mechanicName: z.string().min(1).optional(),
    castActionIds: z.array(z.number().int().positive()).optional(),
  }),
  z.object({
    ...guideCardBase,
    type: z.literal("duty-note"),
    when: z.string().min(1),
    severity: z.enum(["wipe-risk", "important", "useful"]),
  }),
  z.object({
    ...guideCardBase,
    type: z.literal("mechanic"),
    mechanicName: z.string().min(1),
    castActionIds: z.array(z.number().int().positive()).optional(),
  }),
  z.object({
    ...guideCardBase,
    type: z.literal("text"),
    label: z.string().min(1).optional(),
  }),
]);

const encounterWatchTriggerSchema = z.discriminatedUnion("type", [
  z
    .object({
      type: z.literal("target"),
      names: z.array(z.string().min(1)).min(1).optional(),
      nameIds: z.array(z.number().int().positive()).min(1).optional(),
    })
    .refine((trigger) => Boolean(trigger.names?.length || trigger.nameIds?.length), {
      message: "A target trigger needs at least one name or name ID.",
    }),
  z.object({
    type: z.literal("cast"),
    actionIds: z.array(z.number().int().positive()).min(1),
  }),
]);

const encounterWatchSchema = z.object({
  objectiveIndex: z.number().int().nonnegative().optional(),
  enterWhen: z.array(encounterWatchTriggerSchema).min(1),
  phases: z
    .array(
      z.object({
        id: z.string().min(1),
        order: z.number().int().positive(),
        name: z.string().min(1),
        enterWhen: z.array(encounterWatchTriggerSchema).min(1),
      }),
    )
    .min(1)
    .optional(),
});

export const encounterGuideSchema = z
  .object({
    schemaVersion: z.literal(3),
    id: z.string().min(1),
    dutyId: dutyIdSchema,
    locale: z.string().min(2),
    variant: z.string().min(1),
    origin: z.enum(["authored", "generated"]),
    reviewState: z.enum(["reviewed", "unreviewed", "stale"]),
    createdAt: z.iso.datetime(),
    reviewedAt: z.iso.datetime().optional(),
    tracking: z
      .object({
        mode: z.enum(["sequence", "single-boss", "phased-single-boss"]),
        prepSectionId: z.string().min(1).optional(),
      })
      .optional(),
    sections: z
      .array(
        z.object({
          id: z.string().min(1),
          order: z.number().int().positive(),
          kind: z.enum(["prep", "trash", "boss", "note"]),
          name: z.string().min(1),
          bossNameId: z.number().int().positive().optional(),
          watch: encounterWatchSchema.optional(),
          cards: z.array(guideCardSchema).min(1),
        }),
      )
      .min(1),
    sources: z.array(guideSourceSchema).min(1),
    generation: z
      .object({
        agent: z.string().min(1),
        generatedAt: z.iso.datetime(),
        sourceRevisionIds: z.array(z.string().min(1)),
      })
      .optional(),
  })
  .superRefine((guide, context) => {
    const sourceIds = new Set(guide.sources.map((source) => source.id));
    const sectionIds = new Set<string>();
    const cardIds = new Set<string>();

    guide.sections.forEach((section, sectionIndex) => {
      if (sectionIds.has(section.id)) {
        context.addIssue({
          code: "custom",
          message: `Duplicate section ID: ${section.id}`,
          path: ["sections", sectionIndex, "id"],
        });
      }
      sectionIds.add(section.id);

      section.cards.forEach((card, cardIndex) => {
        if (cardIds.has(card.id)) {
          context.addIssue({
            code: "custom",
            message: `Duplicate card ID: ${card.id}`,
            path: ["sections", sectionIndex, "cards", cardIndex, "id"],
          });
        }
        cardIds.add(card.id);

        card.trust.sourceIds.forEach((sourceId, sourceIndex) => {
          if (!sourceIds.has(sourceId)) {
            context.addIssue({
              code: "custom",
              message: `Unknown guide source: ${sourceId}`,
              path: [
                "sections",
                sectionIndex,
                "cards",
                cardIndex,
                "trust",
                "sourceIds",
                sourceIndex,
              ],
            });
          }
        });

        card.castBar?.sourceIds.forEach((sourceId, sourceIndex) => {
          if (!sourceIds.has(sourceId)) {
            context.addIssue({
              code: "custom",
              message: `Unknown cast-bar evidence source: ${sourceId}`,
              path: [
                "sections",
                sectionIndex,
                "cards",
                cardIndex,
                "castBar",
                "sourceIds",
                sourceIndex,
              ],
            });
          }
        });

        if (card.castBar && card.trust.facts === "unverified") {
          context.addIssue({
            code: "custom",
            message: "Cast-bar presentation requires verified or corroborated facts.",
            path: ["sections", sectionIndex, "cards", cardIndex, "castBar"],
          });
        }

        if (card.trust.facts !== "unverified" && card.trust.sourceIds.length === 0) {
          context.addIssue({
            code: "custom",
            message: "Verified and corroborated cards require evidence sources.",
            path: ["sections", sectionIndex, "cards", cardIndex, "trust", "sourceIds"],
          });
        }
        if (card.trust.sticky && card.trust.editorial === "ai-synthesized") {
          context.addIssue({
            code: "custom",
            message: "Only reviewed or author-overridden cards may be sticky.",
            path: ["sections", sectionIndex, "cards", cardIndex, "trust", "sticky"],
          });
        }
      });
    });
  });

export const raidGuideArtifactSchema = z
  .object({
    schemaVersion: z.literal(1),
    duty: dutyCatalogEntrySchema,
    guide: encounterGuideSchema,
  })
  .superRefine((artifact, context) => {
    if (artifact.duty.id !== artifact.guide.dutyId) {
      context.addIssue({
        code: "custom",
        message: "The duty and guide must use the same Content Finder Condition ID.",
        path: ["guide", "dutyId"],
      });
    }
    if (artifact.duty.id !== `cfc:${artifact.duty.cfcId}`) {
      context.addIssue({
        code: "custom",
        message: "Duty id must be derived from its Content Finder Condition ID.",
        path: ["duty", "id"],
      });
    }
    if (artifact.guide.origin === "generated" && !artifact.guide.generation) {
      context.addIssue({
        code: "custom",
        message: "Runtime-generated guides require generation provenance.",
        path: ["guide", "generation"],
      });
    }
  });
