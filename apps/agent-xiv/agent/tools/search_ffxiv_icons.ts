import { defineTool } from "eve/tools";
import { z } from "zod";

import { FFXIV_ICON_KINDS, searchFfxivIcons } from "../../lib/ffxiv-icons/search";
import { inlineFfxivIconMarkdown } from "../../lib/ffxiv-icons/inline-markdown";

const querySchema = z.object({
  label: z
    .string()
    .min(1)
    .max(120)
    .describe(
      "Exact visible concept this icon will label in prose or generated UI, such as 'Tank', 'Holmgang', or 'Stack'.",
    ),
  query: z
    .string()
    .min(1)
    .max(120)
    .describe(
      "An icon meaning or exact FFXIV name, such as 'Holmgang WAR', 'tankbuster', or 'trial'.",
    ),
  kinds: z
    .array(z.enum(FFXIV_ICON_KINDS))
    .max(FFXIV_ICON_KINDS.length)
    .optional()
    .describe("Optional asset families. Omit when unsure."),
});

export default defineTool({
  description:
    "Bulk-search the local FFXIV visual asset index by game name or meaning. Put every needed concept in one queries[] call (up to 12); grouped results come back in the same order. For each query, label must exactly match the visible title/name in prose, VisualList, AbilityGuide, Comparison, or another answer shape; query may add retrieval context such as a job, role, marker, social status, currency, content type, or travel symbol. The visible label anchors retrieval, so over-specific prose or a mistaken family does not silently turn 'Tank' into a tankbuster marker. For generated UI copy assetId exactly. For normal prose copy inlineMarkdown exactly and place it immediately before the matching visible label. Never guess an ID, token, filename, icon number, path, or substitute a web icon.",
  inputSchema: z.object({
    queries: z.array(querySchema).min(1).max(12),
    limitPerQuery: z.number().int().min(1).max(8).default(5),
  }),
  async execute({ queries, limitPerQuery }) {
    return {
      source: "Local icon index",
      instruction:
        "Choose the result whose kind, row, job/category, and description match the intended meaning; do not infer an ID from nearby results. For generated UI copy assetId. For prose copy inlineMarkdown unchanged immediately before the matching visible label, which must remain readable text.",
      results: queries.map(({ label, query, kinds }) => {
        // The visible label is the semantic contract. Models often add retrieval prose such as
        // “shared damage mechanic FFXIV” or choose an over-narrow family. Requiring every token
        // caused empty results and bad retries, so exact visible meaning wins over query phrasing.
        const labelHits = searchFfxivIcons(label, { limit: limitPerQuery });
        const hits =
          labelHits.length > 0
            ? labelHits
            : searchFfxivIcons(query, { kinds, limit: limitPerQuery });
        return {
          label,
          query,
          searchedFor: labelHits.length > 0 ? label : query,
          hits: hits.map((hit) => ({
            assetId: hit.assetId,
            inlineMarkdown: inlineFfxivIconMarkdown(hit.assetId),
            entityId: hit.id,
            kind: hit.kind,
            name: hit.name,
            ...(hit.rowId === undefined ? {} : { rowId: hit.rowId }),
            ...(hit.description ? { description: hit.description.slice(0, 320) } : {}),
            ...(hit.jobs?.length ? { jobs: hit.jobs } : {}),
            ...(hit.jobNames?.length ? { jobNames: hit.jobNames } : {}),
            ...(hit.category ? { category: hit.category } : {}),
            ...(hit.level === undefined ? {} : { level: hit.level }),
            ...(hit.playerAction ? { playerAction: true } : {}),
            ...(hit.pvp ? { pvp: true } : {}),
          })),
        };
      }),
    };
  },
});
