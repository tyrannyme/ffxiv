import { defineCatalog } from "@json-render/core";
import { schema } from "@json-render/react/schema";
import { z } from "zod";

const shortText = z.string().min(1).max(160);
const bodyText = z.string().min(1).max(2_000);
const detailText = z.string().min(1).max(500);
const primitiveValue = z.union([z.string().max(500), z.number(), z.boolean(), z.null()]);
const status = z.enum(["neutral", "positive", "warning", "negative"]).default("neutral");
const nullableShortText = shortText.nullable().default(null);
const nullableDetailText = detailText.nullable().default(null);
const iconAssetId = z
  .string()
  .min(3)
  .max(80)
  .describe("Exact assetId returned by search_ffxiv_icons. Never guess or alter it.");
const nullableIconAssetId = iconAssetId.nullable().default(null);
const iconReference = z
  .object({
    assetId: iconAssetId,
    alt: z.string().max(160).nullable().default(null),
  })
  .strict();
const nullableIconReference = iconReference.nullable().default(null);
const labelledFact = z
  .object({
    label: shortText,
    value: z.string().min(1).max(240),
  })
  .strict();
const marketSummaryFact = labelledFact
  .extend({
    detail: nullableShortText,
  })
  .strict();
const visualBadge = z
  .object({
    label: shortText,
    status,
  })
  .strict();

export const generativeUiCatalog = defineCatalog(schema, {
  components: {
    Column: {
      props: z.object({
        gap: z.enum(["compact", "default", "relaxed"]).default("default"),
      }),
      slots: ["default"],
      description:
        "Vertical layout for composing two or more complete answer blocks. Use as the root only when one high-level answer component is not enough.",
    },
    Row: {
      props: z.object({
        align: z.enum(["start", "center", "stretch"]).default("stretch"),
        gap: z.enum(["compact", "default", "relaxed"]).default("default"),
      }),
      slots: ["default"],
      description:
        "Responsive horizontal layout for two or three complete peer blocks. It stacks on narrow screens. Do not use it to manually assemble icon cards.",
    },
    Section: {
      props: z.object({
        title: shortText,
        description: bodyText.nullable().default(null),
      }),
      slots: ["default"],
      description:
        "A titled group around complete answer blocks. Keep nesting shallow and use only when the answer has genuinely distinct sections.",
    },

    VisualList: {
      props: z
        .object({
          title: nullableShortText,
          subtitle: nullableDetailText,
          layout: z.enum(["auto", "list", "grid"]).default("auto"),
          items: z
            .array(
              z
                .object({
                  title: shortText,
                  icon: iconReference,
                  description: nullableDetailText,
                  meta: nullableShortText,
                  badges: z.array(visualBadge).max(3).default([]),
                  facts: z.array(labelledFact).max(4).default([]),
                })
                .strict(),
            )
            .min(2)
            .max(12),
        })
        .strict(),
      description:
        "Atomic visual collection for 2–12 related FFXIV jobs, roles, mechanic markers, statuses, duties, or other named game concepts. The host owns the compact responsive cards. Search every icon first and put its assetId in that item's icon object. Use this—not Card, Grid, or separate Icon nodes—for visual legends and peer icon cards.",
    },
    AbilityGuide: {
      props: z
        .object({
          title: shortText,
          subtitle: nullableDetailText,
          entries: z
            .array(
              z
                .object({
                  title: shortText,
                  icon: iconReference,
                  role: nullableShortText,
                  description: nullableDetailText.describe(
                    "What the action does. Use either description or purpose.",
                  ),
                  purpose: nullableDetailText.describe(
                    "Alias for description. Use either purpose or description, not both.",
                  ),
                  whenToPress: nullableDetailText.describe(
                    "When the player should use it. Use either whenToPress or when.",
                  ),
                  when: nullableDetailText.describe(
                    "Alias for whenToPress. Use either when or whenToPress, not both.",
                  ),
                  watchFor: nullableDetailText.describe(
                    "Important caveat. Use either watchFor or notes.",
                  ),
                  notes: nullableDetailText.describe(
                    "Alias for watchFor. Use either notes or watchFor, not both.",
                  ),
                  cooldown: nullableShortText,
                  duration: nullableShortText,
                })
                .strict()
                .superRefine((entry, context) => {
                  if (!entry.description && !entry.purpose) {
                    context.addIssue({
                      code: "custom",
                      message: "Provide description or purpose.",
                      path: ["description"],
                    });
                  }
                  if (!entry.whenToPress && !entry.when) {
                    context.addIssue({
                      code: "custom",
                      message: "Provide whenToPress or when.",
                      path: ["whenToPress"],
                    });
                  }
                }),
            )
            .min(2)
            .max(12),
        })
        .strict(),
      description:
        "Atomic FFXIV action/status guide for cooldown kits, mitigation plans, rotation pieces, or ability cheat sheets. Search each exact title first and use its current description. For every entry explain what it does (description or purpose), when to use it (whenToPress or when), and an optional caveat (watchFor or notes). Read effect clauses independently: never turn a physical-damage retaliation trigger into a physical-only mitigation claim, or add a target caveat absent from current text. Omit unknown cooldown/duration values instead of inventing them. The host lays the entries out compactly.",
    },
    Comparison: {
      props: z
        .object({
          title: shortText,
          subtitle: nullableDetailText,
          options: z
            .array(
              z
                .object({
                  title: shortText,
                  subtitle: nullableShortText,
                  icon: nullableIconReference,
                  summary: detailText,
                  recommendation: nullableShortText,
                  facts: z.array(labelledFact).min(1).max(8),
                  advantages: z.array(shortText).max(5).default([]),
                  tradeoffs: z.array(shortText).max(5).default([]),
                })
                .strict(),
            )
            .min(2)
            .max(4),
        })
        .strict(),
      description:
        "Atomic decision aid for comparing 2–4 builds, jobs, gearsets, routes, purchases, or strategies across the same criteria. Put the complete option data here; do not manually compose comparison cards. Use recommendation only when evidence supports it.",
    },
    Steps: {
      props: z
        .object({
          title: shortText,
          subtitle: nullableDetailText,
          items: z
            .array(
              z
                .object({
                  title: shortText,
                  description: detailText,
                  meta: nullableShortText,
                  icon: nullableIconReference,
                })
                .strict(),
            )
            .min(2)
            .max(14),
        })
        .strict(),
      description:
        "Ordered instructions for unlocks, quests, travel, acquisition, crafting, plugin setup, or a rotation sequence. Use when order matters but calendar/encounter status does not. Icons are optional and must come from search_ffxiv_icons.",
    },
    StatGroup: {
      props: z
        .object({
          title: nullableShortText,
          description: nullableDetailText,
          items: z
            .array(
              z
                .object({
                  label: shortText,
                  value: z.string().min(1).max(100),
                  detail: nullableShortText,
                  status,
                })
                .strict(),
            )
            .min(2)
            .max(8),
        })
        .strict(),
      description:
        "A compact snapshot of 2–8 decisive values: character state, inventory totals, currencies, item stats, parse summaries, maintenance duration, or other current facts. Values must share one context.",
    },
    ProgressTracker: {
      props: z
        .object({
          title: shortText,
          description: nullableDetailText,
          value: z.number().min(0).max(100).nullable().default(null),
          valueLabel: nullableShortText,
          milestones: z
            .array(
              z
                .object({
                  title: shortText,
                  detail: nullableDetailText,
                  status: z.enum(["complete", "current", "available", "locked"]),
                })
                .strict(),
            )
            .min(2)
            .max(16),
        })
        .strict(),
      description:
        "Achievement, title, relic, quest-chain, collection, or gearing progress with milestones. Supply value only for a real known percentage; otherwise use milestone status without estimating.",
    },
    MarketBoard: {
      props: z
        .object({
          item: shortText,
          worldOrDc: shortText,
          fetchedAt: shortText,
          freshness: z.enum(["fresh", "stale", "very_stale"]),
          summary: z.array(marketSummaryFact).min(1).max(6),
          listings: z
            .array(
              z
                .object({
                  pricePerUnit: z.string().min(1).max(80),
                  quantity: z.number().int().positive(),
                  total: z.string().min(1).max(80),
                  hq: z.boolean(),
                  world: nullableShortText,
                })
                .strict(),
            )
            .max(12)
            .default([]),
          sourceUrl: z
            .url()
            .max(2_000)
            .refine((url) => url.startsWith("https://")),
        })
        .strict(),
      description:
        "Atomic Universalis market answer. Copy verified values and freshness from get_market_prices. Use formatted gil strings, show cheapest listings, and never imply crowdsourced data is live official data.",
    },
    AcquisitionGuide: {
      props: z
        .object({
          item: shortText,
          description: nullableDetailText,
          paths: z
            .array(
              z
                .object({
                  type: z.enum([
                    "vendor",
                    "trade",
                    "duty",
                    "quest",
                    "craft",
                    "gather",
                    "drop",
                    "other",
                  ]),
                  title: shortText,
                  detail: detailText,
                  cost: nullableShortText,
                  location: nullableShortText,
                })
                .strict(),
            )
            .min(1)
            .max(12),
          sourceUrl: z
            .url()
            .max(2_000)
            .refine((url) => url.startsWith("https://"))
            .nullable()
            .default(null),
          warning: nullableDetailText,
        })
        .strict(),
      description:
        "Atomic answer to ‘how do I get/craft/buy this?’ using verified get_item_sources data. Present each genuinely distinct vendor, trade, duty, quest, craft, gather, or drop path; do not collapse currency costs or locations into vague prose.",
    },

    Checklist: {
      props: z.object({
        title: shortText,
        description: nullableShortText,
        items: z
          .array(
            z.object({
              label: shortText,
              detail: nullableShortText,
              checked: z.boolean().default(false),
            }),
          )
          .min(1)
          .max(20),
      }),
      description: "Interactive local checklist for preparations, shopping, or multi-step work.",
    },
    Timeline: {
      props: z.object({
        title: shortText,
        items: z
          .array(
            z.object({
              title: shortText,
              description: bodyText.nullable().default(null),
              meta: nullableShortText,
              status: z.enum(["complete", "current", "upcoming", "warning"]).default("upcoming"),
            }),
          )
          .min(1)
          .max(12),
      }),
      description:
        "Chronological maintenance windows, patch events, encounter phases, or other time/status sequences. For ordinary instructions use Steps.",
    },
    DataTable: {
      props: z.object({
        caption: nullableShortText,
        columns: z
          .array(
            z.object({
              key: z.string().min(1).max(60),
              label: shortText,
              align: z.enum(["start", "end"]).default("start"),
            }),
          )
          .min(1)
          .max(8),
        rows: z.array(z.record(z.string(), primitiveValue)).min(1).max(30),
      }),
      description:
        "Dense exact evidence where scanning rows against shared columns is the point. Prefer Comparison for 2–4 decisions and MarketBoard for prices.",
    },
    BarChart: {
      props: z.object({
        title: shortText,
        description: nullableShortText,
        items: z
          .array(
            z.object({
              label: shortText,
              value: z.number().min(0),
              displayValue: z.string().min(1).max(60),
            }),
          )
          .min(1)
          .max(10),
      }),
      description:
        "Horizontal bars only when relative non-negative magnitude is the useful insight. Supply an exact human-formatted displayValue for every item.",
    },
    Callout: {
      props: z.object({
        title: shortText,
        description: bodyText,
        status: z.enum(["info", "success", "warning", "danger"]).default("info"),
      }),
      description: "One important recommendation, caveat, warning, or error with a non-color cue.",
    },
    Links: {
      props: z.object({
        title: nullableShortText,
        links: z
          .array(
            z.object({
              label: shortText,
              url: z
                .url()
                .max(2_000)
                .refine((url) => url.startsWith("https://")),
              description: nullableShortText,
            }),
          )
          .min(1)
          .max(8),
      }),
      description: "A short set of verified source or next-step HTTPS links.",
    },
    GearLoadout: {
      props: z.object({
        title: shortText,
        job: z.string().min(1).max(40),
        itemLevel: z.string().max(40).nullable().default(null),
        gcd: z.string().max(40).nullable().default(null),
        pieces: z
          .array(
            z.object({
              slot: shortText,
              name: shortText,
              itemLevel: z.number().int().positive().nullable().default(null),
              details: z.string().max(240).nullable().default(null),
            }),
          )
          .min(1)
          .max(16),
      }),
      description:
        "Complete verified FFXIV equipment set. Never invent omitted pieces, stats, or melds.",
    },

    // Saved conversations still use the components below, so they must keep rendering. New
    // answers should use the ones above instead of assembling cards by hand.
    Flow: {
      props: z.object({ gap: z.enum(["compact", "default", "relaxed"]).default("default") }),
      slots: ["default"],
      description: "Legacy replay component. For new answers use Column.",
    },
    Grid: {
      props: z.object({ columns: z.enum(["two", "three"]).default("two") }),
      slots: ["default"],
      description: "Legacy replay component. Do not manually grid cards in new answers.",
    },
    Icon: {
      props: z.object({
        assetId: iconAssetId,
        label: shortText,
        description: nullableShortText,
        presentation: z.enum(["standalone", "labelled"]).default("labelled"),
        size: z.enum(["small", "medium", "large"]).default("medium"),
      }),
      description:
        "Legacy replay component. New visual collections should use VisualList or AbilityGuide.",
    },
    Card: {
      props: z.object({
        title: shortText,
        subtitle: bodyText.nullable().default(null),
        emphasis: z.enum(["default", "quiet"]).default("default"),
        iconAssetId: nullableIconAssetId,
      }),
      slots: ["default"],
      description:
        "Legacy replay escape hatch. Do not use for peer lists, abilities, comparisons, acquisition, or market answers.",
    },
    Text: {
      props: z.object({
        text: bodyText,
        tone: z.enum(["default", "muted"]).default("default"),
        style: z.enum(["body", "lead", "mono"]).default("body"),
      }),
      description: "Legacy replay component. Prefer normal chat prose outside present_ui.",
    },
    Metric: {
      props: z.object({
        label: shortText,
        value: z.string().min(1).max(80),
        detail: nullableShortText,
        status,
      }),
      description: "Legacy replay component. For new answers use StatGroup.",
    },
    Badge: {
      props: z.object({ label: shortText, status }),
      description: "Legacy replay component. Badges now belong inside a complete answer shape.",
    },
    Progress: {
      props: z.object({
        label: shortText,
        value: z.number().min(0).max(100),
        detail: nullableShortText,
      }),
      description: "Legacy replay component. For multi-stage progress use ProgressTracker.",
    },
    KeyValue: {
      props: z.object({
        title: nullableShortText,
        items: z.array(labelledFact).min(1).max(16),
      }),
      description: "Small metadata escape hatch. Prefer StatGroup or a high-level answer shape.",
    },
    Divider: {
      props: z.object({}),
      description: "Legacy replay component. Prefer component-owned spacing and grouping.",
    },
  },
  actions: {},
});

const boundedSpecSchema = generativeUiCatalog.zodSchema().superRefine((spec, context) => {
  if (Object.keys(spec.elements).length > 48) {
    context.addIssue({
      code: "custom",
      message: "A generated interface may contain at most 48 elements.",
      path: ["elements"],
    });
  }
});

export const uiDraftInputSchema = z.object({
  summary: z
    .string()
    .min(1)
    .max(240)
    .describe("One sentence explaining what the interface presents for history and fallback UI."),
  spec: boundedSpecSchema.describe(
    "One complete interface. Prefer one intent-shaped root component; use Column/Row only to combine a few complete blocks.",
  ),
});

export const presentUiInputSchema = uiDraftInputSchema.extend({
  receipt: z
    .string()
    .regex(/^ui-v1:[a-f0-9]{64}$/)
    .describe("Exact deterministic receipt returned by check_ui for this summary/spec."),
});

export const presentUiOutputSchema = z.object({
  version: z.literal(1),
  summary: z.string(),
  spec: boundedSpecSchema,
});

export function normalizeGenerativeUiSpec(spec: GenerativeUiSpec) {
  const issues: string[] = [];
  const componentDefinitions: Record<string, { props: z.ZodType }> =
    generativeUiCatalog.data.components;
  const elements = Object.fromEntries(
    Object.entries(spec.elements).map(([key, element]) => {
      const definition = componentDefinitions[element.type];
      if (!definition) {
        issues.push(`${key}: unknown component ${element.type}`);
        return [key, element];
      }

      const result = definition.props.safeParse(element.props);
      if (!result.success) {
        const details = result.error.issues
          .slice(0, 12)
          .map((issue) => {
            const path = issue.path.join(".") || "props";
            if (issue.code !== "unrecognized_keys") return `${path}: ${issue.message}`;
            const hints = issue.keys
              .map((unknownKey) => FIELD_REPAIR_HINTS[unknownKey])
              .filter((hint): hint is string => hint !== undefined);
            return `${path}: ${issue.message}${hints.length > 0 ? `. ${[...new Set(hints)].join(" ")}` : ""}`;
          })
          .join("; ");
        issues.push(`${key}: invalid props for ${element.type} (${details})`);
        return [key, element];
      }

      return [key, { ...element, props: result.data }];
    }),
  );

  let root = spec.root;
  if (!(root in elements)) {
    const keys = Object.keys(elements);
    if (keys.length === 1) root = keys[0];
    else issues.push(`root: no element named ${root}`);
  }

  return {
    issues,
    spec: { ...spec, root, elements } as GenerativeUiSpec,
  };
}

export type GenerativeUiSpec = z.infer<typeof boundedSpecSchema>;

const FIELD_REPAIR_HINTS: Record<string, string> = {
  averagePerUnit: "Put average price in a summary { label, value, detail? } entry.",
  cheapestPerUnit: "Put cheapest price in a summary { label, value, detail? } entry.",
  itemId: "Omit itemId; MarketBoard displays the verified item name.",
  itemName: "Use item instead of itemName.",
  items: "AbilityGuide uses entries instead of items.",
  name: "Use title instead of name.",
  note: "Use notes or watchFor instead of note.",
  quality: "Use hq: true or hq: false instead of quality.",
  retainer: "Omit retainer; it is not part of the player-facing MarketBoard listing.",
  scope: "Use worldOrDc instead of scope.",
  source: "Use sourceUrl; the host owns the Universalis source label.",
  timing: "Use when or whenToPress instead of timing.",
  unitsForSale: "Put units for sale in a summary { label, value, detail? } entry.",
};
