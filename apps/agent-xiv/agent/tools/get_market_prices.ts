import { defineTool } from "eve/tools";
import { z } from "zod";

import { resolveItem } from "../../lib/ffxiv-game-data";
import { USER_AGENT } from "../../lib/user-agent";

const listingSchema = z.object({
  pricePerUnit: z.number(),
  quantity: z.number(),
  total: z.number().optional(),
  hq: z.boolean(),
  worldName: z.string().optional(),
  worldID: z.number().optional(),
  retainerName: z.string().optional(),
  lastReviewTime: z.number().optional(),
});

const marketResponseSchema = z.object({
  itemID: z.number(),
  worldID: z.number().optional(),
  worldName: z.string().optional(),
  dcName: z.string().optional(),
  lastUploadTime: z.number(),
  listings: z.array(listingSchema).default([]),
  recentHistory: z
    .array(
      z.object({
        pricePerUnit: z.number(),
        quantity: z.number(),
        hq: z.boolean(),
        timestamp: z.number(),
        worldName: z.string().optional(),
        buyerName: z.string().optional(),
      }),
    )
    .optional(),
  currentAveragePrice: z.number().optional(),
  currentAveragePriceNQ: z.number().optional(),
  currentAveragePriceHQ: z.number().optional(),
  averagePrice: z.number().optional(),
  averagePriceNQ: z.number().optional(),
  averagePriceHQ: z.number().optional(),
  minPrice: z.number().optional(),
  minPriceNQ: z.number().optional(),
  minPriceHQ: z.number().optional(),
  maxPrice: z.number().optional(),
  maxPriceNQ: z.number().optional(),
  maxPriceHQ: z.number().optional(),
  unitsForSale: z.number().optional(),
  unitsSold: z.number().optional(),
});

function freshness(lastUploadTimeMs: number, now: number) {
  const ageMs = Math.max(0, now - lastUploadTimeMs);
  const ageMinutes = Math.round(ageMs / 60_000);
  let status: "fresh" | "stale" | "very_stale";
  if (ageMinutes <= 60) status = "fresh";
  else if (ageMinutes <= 24 * 60) status = "stale";
  else status = "very_stale";

  return {
    lastUploadAt: new Date(lastUploadTimeMs).toISOString(),
    ageMinutes,
    status,
  };
}

function formatGil(value: number | undefined) {
  if (value === undefined || !Number.isFinite(value)) return undefined;
  return Math.round(value);
}

export default defineTool({
  description:
    "Look up Final Fantasy XIV market board prices via Universalis (crowdsourced). Accepts an item name or item id and a world or data center name. Always surface upload freshness — these are not official Square Enix live prices. Use for 'how much is X on my world?' and similar gil questions.",
  inputSchema: z.object({
    item: z
      .string()
      .min(1)
      .describe("Item name (e.g. 'Grade 4 Gemdraught of Strength') or numeric item id."),
    worldOrDc: z
      .string()
      .min(1)
      .describe(
        "World name (e.g. Gilgamesh) or data center name (e.g. Crystal, Chaos, Elemental). If the player named none, use their current world from the live client, or ask.",
      ),
    listingsLimit: z
      .number()
      .int()
      .min(1)
      .max(20)
      .default(8)
      .describe("How many cheapest current listings to return."),
    hqOnly: z
      .boolean()
      .default(false)
      .describe(
        "If true, only include HQ listings in the listing list (summary still reports NQ/HQ mins when available).",
      ),
  }),
  async execute({ item, worldOrDc, listingsLimit, hqOnly }, ctx) {
    const now = Date.now();
    const fetchedAt = new Date(now).toISOString();
    const resolved = resolveItem(item);

    if (resolved.item === null) {
      return {
        fetchedAt,
        found: false as const,
        query: item,
        worldOrDc,
        candidates: resolved.candidates.map((hit) => ({
          id: hit.id,
          name: hit.name,
          ...(hit.uiCategory === undefined ? {} : { uiCategory: hit.uiCategory }),
        })),
        note: "No matching item in local game data. Try search_game_data for a closer name.",
        source: "Local item index + Universalis",
      };
    }

    const catalog = resolved.item;
    if (catalog.isUntradable) {
      return {
        fetchedAt,
        found: true as const,
        item: {
          id: catalog.id,
          name: catalog.name,
          isUntradable: true,
          isUnique: catalog.isUnique,
          ...(catalog.itemUiCategoryName === undefined
            ? {}
            : { uiCategory: catalog.itemUiCategoryName }),
        },
        worldOrDc,
        market: null,
        note: "This item is untradable and cannot appear on the market board.",
        source: "Local item index + Universalis",
        marketBoardUrl: `https://universalis.app/market/${catalog.id}`,
      };
    }

    const endpoint = `https://universalis.app/api/v2/${encodeURIComponent(worldOrDc)}/${catalog.id}?listings=${listingsLimit}&entries=5`;
    const response = await fetch(endpoint, {
      headers: {
        Accept: "application/json",
        "User-Agent": USER_AGENT,
      },
      signal: AbortSignal.any([ctx.abortSignal, AbortSignal.timeout(12_000)]),
    });

    if (response.status === 404) {
      return {
        fetchedAt,
        found: true as const,
        item: {
          id: catalog.id,
          name: catalog.name,
          isUntradable: false,
          isUnique: catalog.isUnique,
          ...(catalog.itemUiCategoryName === undefined
            ? {}
            : { uiCategory: catalog.itemUiCategoryName }),
        },
        worldOrDc,
        market: null,
        note: `Universalis returned 404 for world/DC "${worldOrDc}" or item ${catalog.id}. Check the world or data center spelling.`,
        source: "Universalis API",
        marketBoardUrl: `https://universalis.app/market/${catalog.id}`,
      };
    }

    if (!response.ok) {
      throw new Error(`Universalis returned HTTP ${response.status} for ${endpoint}.`);
    }

    const payload = marketResponseSchema.parse(await response.json());
    const upload = freshness(payload.lastUploadTime, now);

    let listings = payload.listings.map((listing) => ({
      pricePerUnit: listing.pricePerUnit,
      quantity: listing.quantity,
      total: listing.total ?? listing.pricePerUnit * listing.quantity,
      hq: listing.hq,
      ...(listing.worldName === undefined ? {} : { worldName: listing.worldName }),
      ...(listing.retainerName === undefined ? {} : { retainerName: listing.retainerName }),
      ...(listing.lastReviewTime === undefined
        ? {}
        : { listedAt: new Date(listing.lastReviewTime * 1000).toISOString() }),
    }));

    if (hqOnly) {
      listings = listings.filter((listing) => listing.hq);
    }

    listings = listings.slice(0, listingsLimit);

    const recentSales = (payload.recentHistory ?? []).slice(0, 5).map((sale) => ({
      pricePerUnit: sale.pricePerUnit,
      quantity: sale.quantity,
      hq: sale.hq,
      soldAt: new Date(sale.timestamp * 1000).toISOString(),
      ...(sale.worldName === undefined ? {} : { worldName: sale.worldName }),
    }));

    return {
      fetchedAt,
      found: true as const,
      item: {
        id: catalog.id,
        name: catalog.name,
        isUntradable: false,
        isUnique: catalog.isUnique,
        ...(catalog.itemUiCategoryName === undefined
          ? {}
          : { uiCategory: catalog.itemUiCategoryName }),
      },
      worldOrDc,
      scope: {
        worldName: payload.worldName,
        worldId: payload.worldID,
        dcName: payload.dcName,
      },
      market: {
        minPrice: formatGil(payload.minPrice),
        minPriceNQ: formatGil(payload.minPriceNQ),
        minPriceHQ: formatGil(payload.minPriceHQ),
        averagePrice: formatGil(payload.averagePrice ?? payload.currentAveragePrice),
        averagePriceNQ: formatGil(payload.averagePriceNQ ?? payload.currentAveragePriceNQ),
        averagePriceHQ: formatGil(payload.averagePriceHQ ?? payload.currentAveragePriceHQ),
        unitsForSale: payload.unitsForSale,
        listings,
        recentSales,
        freshness: upload,
      },
      note:
        upload.status === "fresh"
          ? "Prices are crowdsourced via Universalis; still treat as approximate."
          : `Market data may be outdated (last upload ${upload.ageMinutes} minutes ago, status=${upload.status}).`,
      source: "Universalis API (crowdsourced market board)",
      marketBoardUrl: `https://universalis.app/market/${catalog.id}`,
    };
  },
});
