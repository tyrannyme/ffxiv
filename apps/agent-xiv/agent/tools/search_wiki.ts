import { defineTool } from "eve/tools";
import { z } from "zod";

import { searchWiki } from "../../lib/ffxiv-wiki";

export default defineTool({
  description:
    "Search the Final Fantasy XIV Console Games Wiki for article titles. Use for how-to guides, duty/feature overviews, unlock paths, MSQ, and named game content. Prefer this over open web search. After finding a title, call get_wiki_page for the article body. Not for live market prices or Lodestone news.",
  inputSchema: z.object({
    query: z
      .string()
      .min(1)
      .describe("Search text, e.g. 'Ultimate Edenmorn Battleaxe' or 'Futures Rewritten'."),
    limit: z.number().int().min(1).max(15).default(8),
  }),
  async execute({ query, limit }, ctx) {
    const hits = await searchWiki(
      query,
      limit,
      AbortSignal.any([ctx.abortSignal, AbortSignal.timeout(12_000)]),
    );

    return {
      fetchedAt: new Date().toISOString(),
      query,
      hits,
      source: "Final Fantasy XIV Console Games Wiki (MediaWiki opensearch)",
      wiki: "https://ffxiv.consolegameswiki.com/",
    };
  },
});
