import { bridgeGet } from "@/lib/agent-bridge";
import { lookupLodestonePortrait } from "@/lib/lodestone";

export const dynamic = "force-dynamic";

export type CharacterProfileResponse =
  | {
      /** Plugin/game not reachable. */
      status: "offline";
      online: false;
    }
  | {
      /** Bridge is up; title screen, character select, or player not loaded. */
      status: "no_character";
      online: false;
      bridgeAvailable: true;
      loggedIn: boolean;
      playerLoaded: false;
    }
  | {
      /** Local character is loaded in the world. */
      status: "in_game";
      online: true;
      name: string;
      world: string;
      job: string;
      jobAbbreviation: string;
      level: number;
      location: string;
      companyTag: string | null;
      portraitUrl: string | null;
      faceUrl: string | null;
      lodestoneId: number | null;
      lodestoneUrl: string | null;
    };

/**
 * Aggregate live Agent Bridge identity + Lodestone portrait for the sidebar.
 *
 * Presence is derived from the atomic /v1/raid-mode player + session snapshot
 * (not a short health probe).
 * Health-only gating was too brittle under Wine (timeouts → false offline →
 * portrait vanishes while still in world).
 *
 * Always returns 200: offline | no_character | in_game.
 */
export async function GET() {
  try {
    const snapshotRes = await bridgeGet("/v1/raid-mode", undefined, 5_000);
    const snapshotFacts = snapshotRes.ok ? (snapshotRes.data.facts ?? {}) : {};
    const facts = recordFact(snapshotFacts, "player");
    const sessionFacts = recordFact(snapshotFacts, "session");
    const presence = classifyFromBridgeSnapshot(snapshotRes.ok, facts, sessionFacts);

    if (presence.status === "offline") {
      return Response.json(
        { status: "offline", online: false } satisfies CharacterProfileResponse,
        { headers: cacheHeaders(5) },
      );
    }

    if (presence.status === "no_character") {
      return Response.json(
        {
          status: "no_character",
          online: false,
          bridgeAvailable: true,
          loggedIn: presence.loggedIn,
          playerLoaded: false,
        } satisfies CharacterProfileResponse,
        { headers: cacheHeaders(5) },
      );
    }

    const name = stringFact(facts, "name");
    const world = stringFact(facts, "world");
    const jobAbbreviation = stringFact(facts, "job");
    const level = numberFact(facts, "level") ?? 0;
    const companyTag = stringFact(facts, "companyTag") || null;
    const location =
      stringFact(sessionFacts, "territory") ||
      stringFact(sessionFacts, "territoryName") ||
      parseTerritoryFromSessionText(snapshotRes.ok ? snapshotRes.data.text : "") ||
      "Unknown location";

    // Portrait is best-effort; never fail the profile if Lodestone is slow/down.
    const portrait = await Promise.race([
      lookupLodestonePortrait(name, world),
      new Promise<null>((resolve) => {
        setTimeout(() => resolve(null), 4_000);
      }),
    ]);

    const body: CharacterProfileResponse = {
      status: "in_game",
      online: true,
      name,
      world,
      job: jobAbbreviation,
      jobAbbreviation,
      level,
      location,
      companyTag,
      portraitUrl: portrait?.portraitUrl ?? null,
      faceUrl: portrait?.faceUrl ?? null,
      lodestoneId: portrait?.characterId ?? null,
      lodestoneUrl: portrait?.profileUrl ?? null,
    };

    return Response.json(body, { headers: cacheHeaders(30) });
  } catch {
    return Response.json({ status: "offline", online: false } satisfies CharacterProfileResponse, {
      headers: cacheHeaders(5),
    });
  }
}

function classifyFromBridgeSnapshot(
  available: boolean,
  playerFacts: Record<string, unknown>,
  sessionFacts: Record<string, unknown>,
): { status: "offline" } | { status: "no_character"; loggedIn: boolean } | { status: "in_game" } {
  if (!available) return { status: "offline" };
  const name = stringFact(playerFacts, "name");
  const world = stringFact(playerFacts, "world");
  if (name && world) return { status: "in_game" };
  return { status: "no_character", loggedIn: Boolean(sessionFacts.loggedIn) };
}

function stringFact(facts: Record<string, unknown>, key: string): string {
  const v = facts[key];
  return typeof v === "string" ? v : "";
}

function numberFact(facts: Record<string, unknown>, key: string): number | null {
  const v = facts[key];
  return typeof v === "number" && Number.isFinite(v) ? v : null;
}

function recordFact(facts: Record<string, unknown>, key: string): Record<string, unknown> {
  const value = facts[key];
  return typeof value === "object" && value !== null ? (value as Record<string, unknown>) : {};
}

function parseTerritoryFromSessionText(text: string): string {
  // Agent text: "In Radz-at-Han, map 694. Client is idle."
  const m = text.match(/^In\s+([^,.]+)/i);
  return m?.[1]?.trim() ?? "";
}

function cacheHeaders(seconds: number) {
  return {
    "Cache-Control": `private, max-age=0, s-maxage=${seconds}, stale-while-revalidate=${seconds * 2}`,
  };
}
