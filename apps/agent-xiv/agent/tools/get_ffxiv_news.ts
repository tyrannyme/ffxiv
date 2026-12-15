import { defineTool } from "eve/tools";
import { z } from "zod";

import { USER_AGENT } from "../../lib/user-agent";

const feedCategories = ["topics", "notices", "maintenance", "updates"] as const;
const categorySchema = z.enum(["all", ...feedCategories]);
const feedItemSchema = z.object({
  id: z.string(),
  url: z.url(),
  title: z.string(),
  time: z.iso.datetime(),
  description: z.string().optional(),
  start: z.iso.datetime().optional(),
  end: z.iso.datetime().optional(),
});
const allFeedsSchema = z.object({
  topics: z.array(feedItemSchema),
  notices: z.array(feedItemSchema),
  maintenance: z.array(feedItemSchema),
  updates: z.array(feedItemSchema),
});

type FeedCategory = (typeof feedCategories)[number];
type FeedItem = z.infer<typeof feedItemSchema>;

function maintenanceStatus(item: FeedItem, now: number) {
  if (item.start === undefined || item.end === undefined) return undefined;

  const startsAt = Date.parse(item.start);
  const endsAt = Date.parse(item.end);
  if (now >= endsAt) return "ended" as const;
  if (now >= startsAt) return "active" as const;
  return "scheduled" as const;
}

function normalizeItem(item: FeedItem, category: FeedCategory, now: number) {
  const status = category === "maintenance" ? maintenanceStatus(item, now) : undefined;

  return {
    category,
    id: item.id,
    title: item.title,
    url: item.url,
    publishedAt: item.time,
    ...(item.description === undefined ? {} : { summary: item.description }),
    ...(item.start === undefined ? {} : { startsAt: item.start }),
    ...(item.end === undefined ? {} : { endsAt: item.end }),
    ...(status === undefined ? {} : { status }),
  };
}

export default defineTool({
  description:
    "Get current Final Fantasy XIV Lodestone news, including topics, notices, maintenance schedules, and game updates. Use this for questions such as 'When is the next maintenance?' rather than relying on memory.",
  inputSchema: z.object({
    category: categorySchema.default("all").describe("The kind of Lodestone news to retrieve."),
    limit: z.number().int().min(1).max(20).default(10),
    upcomingOnly: z
      .boolean()
      .default(false)
      .describe(
        "For maintenance, return only active or scheduled entries. Ignored for other categories.",
      ),
  }),
  async execute({ category, limit, upcomingOnly }, ctx) {
    const response = await fetch(`https://lodestonenews.com/news/${category}?locale=na`, {
      headers: {
        Accept: "application/json",
        "User-Agent": USER_AGENT,
      },
      signal: AbortSignal.any([ctx.abortSignal, AbortSignal.timeout(10_000)]),
    });

    if (!response.ok) {
      throw new Error(`Lodestone News returned HTTP ${response.status}.`);
    }

    const payload: unknown = await response.json();
    const now = Date.now();
    const fetchedAt = new Date(now).toISOString();

    const entries = (() => {
      if (category !== "all") {
        return z
          .array(feedItemSchema)
          .parse(payload)
          .map((item) => normalizeItem(item, category, now));
      }

      const allFeeds = allFeedsSchema.parse(payload);
      return feedCategories.flatMap((feedCategory) =>
        allFeeds[feedCategory].map((item) => normalizeItem(item, feedCategory, now)),
      );
    })();

    const filteredEntries = entries
      .filter(
        (entry) =>
          !upcomingOnly ||
          entry.category !== "maintenance" ||
          entry.status === "active" ||
          entry.status === "scheduled",
      )
      // This filter created a new array, so sorting it cannot mutate the parsed feed.
      // oxlint-disable-next-line unicorn/no-array-sort
      .sort((left, right) => {
        if (upcomingOnly && left.category === "maintenance" && right.category === "maintenance") {
          return (
            Date.parse(left.startsAt ?? left.publishedAt) -
            Date.parse(right.startsAt ?? right.publishedAt)
          );
        }
        return Date.parse(right.publishedAt) - Date.parse(left.publishedAt);
      })
      .slice(0, limit);

    return {
      fetchedAt,
      locale: "na",
      category,
      entries: filteredEntries,
      source: "Lodestone News API, linking to official FINAL FANTASY XIV Lodestone posts",
    };
  },
});
