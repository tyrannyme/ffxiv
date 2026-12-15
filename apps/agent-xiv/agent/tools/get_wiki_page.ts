import { defineTool } from "eve/tools";
import { z } from "zod";

import { getWikiPage } from "../../lib/ffxiv-wiki";

export default defineTool({
  description:
    "Fetch one Final Fantasy XIV Console Games Wiki article by exact title and return plain-text content (length-capped). Use after search_wiki, or when you already know the page title. Prefer this over fetching arbitrary URLs. One page per call — do not crawl linked pages unless the user needs another specific topic. Not for market prices or live maintenance (use get_market_prices / get_ffxiv_news).",
  inputSchema: z.object({
    title: z
      .string()
      .min(1)
      .describe(
        "Exact wiki page title, e.g. 'Ultimate Edenmorn Battleaxe' or 'Futures Rewritten (Ultimate)'.",
      ),
    maxChars: z
      .number()
      .int()
      .min(500)
      .max(20_000)
      .default(8_000)
      .describe("Maximum characters of plain text to return. Default 8000."),
  }),
  async execute({ title, maxChars }, ctx) {
    const page = await getWikiPage(
      title,
      maxChars,
      AbortSignal.any([ctx.abortSignal, AbortSignal.timeout(15_000)]),
    );

    if ("error" in page) {
      return {
        fetchedAt: new Date().toISOString(),
        found: false as const,
        title: page.title,
        error: page.error,
        note: "Try search_wiki for a matching title, or a close variant of the page name.",
        source: "Final Fantasy XIV Console Games Wiki (MediaWiki parse)",
      };
    }

    return {
      fetchedAt: new Date().toISOString(),
      found: true as const,
      title: page.title,
      url: page.url,
      pageId: page.pageId,
      text: page.text,
      truncated: page.truncated,
      source: "Final Fantasy XIV Console Games Wiki (MediaWiki parse)",
    };
  },
});
