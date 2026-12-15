/**
 * Loopback client for Agent Bridge (Dalamud plugin HTTP API).
 *
 * Uses Node's `http` module (not undici `fetch`): Wine's HttpListener often
 * closes sockets in a way undici treats as fatal, while curl/http work fine.
 *
 * Safety rules:
 * - Connect only to this machine, unless AGENT_BRIDGE_ALLOW_REMOTE=1 allows another host.
 * - Short timeouts; never hang the agent on a dead game client.
 * - All failures are structured results — never throw into the tool loop.
 * - Only call known GET/POST paths; no arbitrary path injection.
 * - Screenshot PNG bytes use `bridgeCaptureScreenshot` (not the JSON client).
 */

import http from "node:http";
import https from "node:https";
import { URL } from "node:url";

const DEFAULT_BASE = "http://127.0.0.1:7920";
const DEFAULT_CONNECT_MS = 800;
const DEFAULT_READ_MS = 8_000;
const DEFAULT_ACTION_MS = 25_000;
const TRANSIENT_PLAYER_LOAD_GRACE_MS = 30_000;

let lastReadyHealth: { at: number; health: BridgeHealth } | undefined;

export type BridgeErrorCode =
  | "bridge_offline"
  | "not_logged_in"
  | "http_error"
  | "timeout"
  | "invalid_response"
  | "action_failed"
  | "bad_input";

export type BridgeAgentResponse = {
  text: string;
  source?: string;
  freshness?: string | null;
  facts?: Record<string, unknown> | null;
};

export type BridgeResult =
  | { ok: true; data: BridgeAgentResponse }
  | { ok: false; code: BridgeErrorCode; message: string };

export type BridgeHealth = {
  available: boolean;
  loggedIn: boolean;
  playerLoaded: boolean;
  version?: string;
  port?: number;
  summary?: string;
};

/**
 * Connection + character readiness for every bridge consumer (tools, profile, instructions).
 *
 * - offline: plugin/game not reachable
 * - no_character: bridge is up but title screen, character select, or player not loaded yet
 * - in_game: local player is loaded — safe for character-dependent APIs
 */
export type BridgePresenceStatus = "offline" | "no_character" | "in_game";

export type BridgePresence = BridgeHealth & {
  status: BridgePresenceStatus;
};

function baseUrl(): string {
  const raw = process.env.AGENT_BRIDGE_URL?.trim() || DEFAULT_BASE;
  try {
    const u = new URL(raw);
    if (
      process.env.AGENT_BRIDGE_ALLOW_REMOTE !== "1" &&
      u.hostname !== "127.0.0.1" &&
      u.hostname !== "localhost" &&
      u.hostname !== "[::1]"
    ) {
      return DEFAULT_BASE;
    }
    return u.origin;
  } catch {
    return DEFAULT_BASE;
  }
}

function buildUrl(
  path: string,
  query?: Record<string, string | number | boolean | undefined>,
): URL {
  const p = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(p, baseUrl());
  if (query) {
    for (const [k, v] of Object.entries(query)) {
      if (v === undefined || v === null) continue;
      url.searchParams.set(k, String(v));
    }
  }
  return url;
}

type RequestOptions = {
  /**
   * Health (and similar) is valid without a loaded character. When true, skip
   * soft not-in-game mapping so title-screen health stays a successful probe.
   */
  allowWithoutCharacter?: boolean;
};

function requestJson(
  method: "GET" | "POST",
  path: string,
  query?: Record<string, string | number | boolean | undefined>,
  timeoutMs: number = DEFAULT_READ_MS,
  options: RequestOptions = {},
): Promise<BridgeResult> {
  if (!path.startsWith("/v1/")) {
    return Promise.resolve({
      ok: false,
      code: "bad_input",
      message: "Path must be under /v1/.",
    });
  }
  if (path.startsWith("/v1/screenshot")) {
    return Promise.resolve({
      ok: false,
      code: "bad_input",
      message:
        "Use bridgeCaptureScreenshot for PNG captures; JSON /v1/screenshot is not used from Eve tools.",
    });
  }

  let url: URL;
  try {
    url = buildUrl(path, query);
  } catch {
    return Promise.resolve({
      ok: false,
      code: "bad_input",
      message: "Invalid Agent Bridge URL.",
    });
  }

  const lib = url.protocol === "https:" ? https : http;
  const allowWithoutCharacter = options.allowWithoutCharacter === true;

  return new Promise((resolve) => {
    let settled = false;
    const finish = (result: BridgeResult) => {
      if (settled) return;
      settled = true;
      resolve(result);
    };

    const req = lib.request(
      {
        protocol: url.protocol,
        hostname: url.hostname.replace(/^\[|\]$/g, ""),
        port: url.port || (url.protocol === "https:" ? 443 : 80),
        path: `${url.pathname}${url.search}`,
        method,
        headers: {
          Accept: "application/json",
          Connection: "close",
          ...(method === "POST" ? { "Content-Length": "0" } : {}),
        },
        timeout: timeoutMs,
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (c) => chunks.push(Buffer.isBuffer(c) ? c : Buffer.from(c)));
        res.on("end", () => {
          const raw = Buffer.concat(chunks).toString("utf8");
          let body: unknown;
          try {
            body = JSON.parse(raw);
          } catch {
            finish({
              ok: false,
              code: "invalid_response",
              message: `Agent Bridge returned non-JSON (HTTP ${res.statusCode ?? 0}).`,
            });
            return;
          }

          if ((res.statusCode ?? 0) < 200 || (res.statusCode ?? 0) >= 300) {
            const msg =
              typeof body === "object" &&
              body !== null &&
              "message" in body &&
              typeof body.message === "string"
                ? body.message
                : `HTTP ${res.statusCode}`;
            finish({
              ok: false,
              code: res.statusCode === 503 ? "bridge_offline" : "http_error",
              message: msg,
            });
            return;
          }

          if (typeof body !== "object" || body === null || !("text" in body)) {
            finish({
              ok: false,
              code: "invalid_response",
              message: "Agent Bridge response missing text field.",
            });
            return;
          }

          const rec = body as Record<string, unknown>;
          const textValue = rec.text;
          const data: BridgeAgentResponse = {
            text:
              typeof textValue === "string"
                ? textValue
                : textValue == null
                  ? ""
                  : typeof textValue === "number" || typeof textValue === "boolean"
                    ? String(textValue)
                    : (JSON.stringify(textValue) ?? ""),
            source: typeof rec.source === "string" ? rec.source : undefined,
            freshness: typeof rec.freshness === "string" ? rec.freshness : null,
            facts:
              typeof rec.facts === "object" && rec.facts !== null
                ? (rec.facts as Record<string, unknown>)
                : null,
          };

          if (data.facts && data.facts.ok === false) {
            finish({
              ok: false,
              code: "action_failed",
              message: data.text || "In-game action failed.",
            });
            return;
          }

          // Title / character select / unload: plugin returns 200 with soft empty state.
          if (!allowWithoutCharacter) {
            const notInGame = classifyNotInGameResponse(data);
            if (notInGame) {
              finish(notInGame);
              return;
            }
          }

          finish({ ok: true, data });
        });
        res.on("error", () => {
          finish({
            ok: false,
            code: "bridge_offline",
            message: "Agent Bridge connection dropped while reading the response.",
          });
        });
      },
    );

    req.on("timeout", () => {
      // Do not destroy the socket. On Wine that makes HttpListener call the unimplemented
      // HttpCancelHttpRequest API when it later writes the response. Resolve the caller's
      // deadline, but let this loopback exchange finish and close naturally in the background.
      finish({
        ok: false,
        code: "timeout",
        message: `Agent Bridge timed out after ${timeoutMs}ms (${path}).`,
      });
    });

    req.on("error", () => {
      finish({
        ok: false,
        code: "bridge_offline",
        message: "Agent Bridge is not reachable (game/plugin may be closed).",
      });
    });

    req.end();
  });
}

/** Safe GET to a known Agent Bridge path. */
export async function bridgeGet(
  path: string,
  query?: Record<string, string | number | boolean | undefined>,
  timeoutMs: number = DEFAULT_READ_MS,
): Promise<BridgeResult> {
  return requestJson("GET", path, query, timeoutMs);
}

/** Safe POST (nav/travel/interact). Query params only — no request body. */
export async function bridgePost(
  path: string,
  query?: Record<string, string | number | boolean | undefined>,
  timeoutMs: number = DEFAULT_ACTION_MS,
): Promise<BridgeResult> {
  return requestJson("POST", path, query, timeoutMs);
}

export type BridgeScreenshotResult =
  | {
      ok: true;
      png: Buffer;
      width: number | null;
      height: number | null;
    }
  | { ok: false; code: BridgeErrorCode; message: string };

/**
 * Capture a game screenshot as PNG bytes via Agent Bridge.
 * Prefer this over the JSON client — the plugin returns raw image/png by default.
 */
export async function bridgeCaptureScreenshot(options?: {
  hideHud?: boolean;
  timeoutMs?: number;
}): Promise<BridgeScreenshotResult> {
  const hideHud = options?.hideHud === true;
  const timeoutMs = options?.timeoutMs ?? 45_000;

  let url: URL;
  try {
    url = buildUrl("/v1/screenshot", { hideHud: hideHud ? 1 : 0 });
  } catch {
    return { ok: false, code: "bad_input", message: "Invalid Agent Bridge URL." };
  }

  const gate = await requireInGamePlayer(DEFAULT_CONNECT_MS);
  if (gate) {
    return { ok: false, code: gate.code, message: gate.message };
  }

  const lib = url.protocol === "https:" ? https : http;

  return new Promise((resolve) => {
    let settled = false;
    const finish = (result: BridgeScreenshotResult) => {
      if (settled) return;
      settled = true;
      resolve(result);
    };

    const req = lib.request(
      {
        protocol: url.protocol,
        hostname: url.hostname.replace(/^\[|\]$/g, ""),
        port: url.port || (url.protocol === "https:" ? 443 : 80),
        path: `${url.pathname}${url.search}`,
        method: "GET",
        headers: {
          Accept: "image/png, application/json;q=0.1",
          Connection: "close",
        },
        timeout: timeoutMs,
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (c) => chunks.push(Buffer.isBuffer(c) ? c : Buffer.from(c)));
        res.on("end", () => {
          const status = res.statusCode ?? 0;
          const body = Buffer.concat(chunks);
          const contentType = res.headers["content-type"] ?? "";

          if (status < 200 || status >= 300) {
            let message = `HTTP ${status}`;
            try {
              const j = JSON.parse(body.toString("utf8")) as { message?: string };
              if (typeof j.message === "string" && j.message.trim()) message = j.message;
            } catch {
              /* ignore */
            }
            finish({
              ok: false,
              code: status === 503 ? "bridge_offline" : "http_error",
              message,
            });
            return;
          }

          if (!contentType.includes("image/png") && body.length > 8) {
            // Plugin may have returned JSON error with 200 in rare cases.
            if (body[0] === 0x7b /* { */) {
              try {
                const j = JSON.parse(body.toString("utf8")) as {
                  message?: string;
                  text?: string;
                };
                finish({
                  ok: false,
                  code: "action_failed",
                  message: j.message || j.text || "Screenshot failed.",
                });
                return;
              } catch {
                /* fall through */
              }
            }
          }

          // PNG magic
          if (
            body.length < 24 ||
            body[0] !== 0x89 ||
            body[1] !== 0x50 ||
            body[2] !== 0x4e ||
            body[3] !== 0x47
          ) {
            finish({
              ok: false,
              code: "invalid_response",
              message: "Agent Bridge did not return a PNG screenshot.",
            });
            return;
          }

          const widthRaw = res.headers["x-agentbridge-width"];
          const heightRaw = res.headers["x-agentbridge-height"];
          const width =
            typeof widthRaw === "string" && widthRaw.trim() ? Number.parseInt(widthRaw, 10) : null;
          const height =
            typeof heightRaw === "string" && heightRaw.trim()
              ? Number.parseInt(heightRaw, 10)
              : null;

          finish({
            ok: true,
            png: body,
            width: Number.isFinite(width) ? width : null,
            height: Number.isFinite(height) ? height : null,
          });
        });
        res.on("error", () => {
          finish({
            ok: false,
            code: "bridge_offline",
            message: "Agent Bridge connection dropped while reading the screenshot.",
          });
        });
      },
    );

    req.on("timeout", () => {
      // See requestJson: report the deadline without canceling Wine's HttpListener request.
      finish({
        ok: false,
        code: "timeout",
        message: `Screenshot timed out after ${timeoutMs}ms.`,
      });
    });

    req.on("error", () => {
      finish({
        ok: false,
        code: "bridge_offline",
        message: "Agent Bridge is not reachable (game/plugin may be closed).",
      });
    });

    req.end();
  });
}

/**
 * Fast health probe for turn.started resolvers.
 * Returns available=false on any failure (never throws).
 */
export async function probeBridgeHealth(
  timeoutMs: number = DEFAULT_CONNECT_MS,
): Promise<BridgeHealth> {
  // On the title screen loggedIn:false is the answer, not an error.
  const result = await requestJson("GET", "/v1/health", undefined, timeoutMs, {
    allowWithoutCharacter: true,
  });
  if (!result.ok) {
    return { available: false, loggedIn: false, playerLoaded: false };
  }
  const facts = result.data.facts ?? {};
  const loggedIn = Boolean(facts.loggedIn);
  const playerLoaded = Boolean(facts.playerLoaded);
  return {
    available: true,
    loggedIn,
    playerLoaded,
    version: typeof facts.version === "string" ? facts.version : undefined,
    port: typeof facts.port === "number" ? facts.port : undefined,
    summary: result.data.text,
  };
}

/**
 * Health + character readiness. Prefer this over probing flags by hand.
 * `playerLoaded` is required for in_game — loggedIn alone is not enough
 * (character select / loading can be ambiguous).
 */
export async function probeBridgePresence(
  timeoutMs: number = DEFAULT_CONNECT_MS,
): Promise<BridgePresence> {
  const health = await probeBridgeHealth(timeoutMs);
  if (health.available && health.playerLoaded) {
    lastReadyHealth = { at: Date.now(), health };
    return classifyBridgePresence(health);
  }

  if (
    health.available &&
    lastReadyHealth &&
    Date.now() - lastReadyHealth.at <= TRANSIENT_PLAYER_LOAD_GRACE_MS
  ) {
    return classifyBridgePresence({
      ...lastReadyHealth.health,
      available: true,
      loggedIn: health.loggedIn || lastReadyHealth.health.loggedIn,
      playerLoaded: true,
      summary: "Agent Bridge is up; retaining the recent player through a transient load gap.",
    });
  }

  return classifyBridgePresence(health);
}

export function classifyBridgePresence(health: BridgeHealth): BridgePresence {
  if (!health.available) {
    return {
      status: "offline",
      available: false,
      loggedIn: false,
      playerLoaded: false,
    };
  }
  if (!health.playerLoaded) {
    return {
      status: "no_character",
      available: true,
      loggedIn: health.loggedIn,
      playerLoaded: false,
      version: health.version,
      port: health.port,
      summary: health.summary,
    };
  }
  return {
    status: "in_game",
    available: true,
    loggedIn: health.loggedIn,
    playerLoaded: true,
    version: health.version,
    port: health.port,
    summary: health.summary,
  };
}

/** True when bridge is up and a local character is loaded (in the world). */
export async function isIngameBridgeReady(): Promise<boolean> {
  const presence = await probeBridgePresence();
  return presence.status === "in_game";
}

/** Structured failure when a character-dependent call is made without a loaded player. */
function notInGameResult(presence: BridgePresence): Extract<BridgeResult, { ok: false }> {
  if (presence.status === "offline") {
    return {
      ok: false,
      code: "bridge_offline",
      message: "Agent Bridge is not reachable (game/plugin may be closed).",
    };
  }
  return {
    ok: false,
    code: "not_logged_in",
    message:
      "No character is loaded. The client is on the title screen, character select, or still loading — wait until you are in the world.",
  };
}

/**
 * Gate for character-dependent APIs/tools. Returns null when in_game;
 * otherwise a structured failure (never throws).
 */
export async function requireInGamePlayer(
  timeoutMs: number = DEFAULT_CONNECT_MS,
): Promise<Extract<BridgeResult, { ok: false }> | null> {
  const presence = await probeBridgePresence(timeoutMs);
  if (presence.status === "in_game") return null;
  return notInGameResult(presence);
}

/** Shape tool failures for the model (never throw). */
export function bridgeFailure(result: Extract<BridgeResult, { ok: false }>) {
  return {
    ok: false as const,
    code: result.code,
    text: result.message,
    facts: { ok: false as const, code: result.code },
  };
}

export function bridgeSuccess(data: BridgeAgentResponse) {
  return {
    ok: true as const,
    text: data.text,
    source: data.source ?? null,
    freshness: data.freshness ?? null,
    facts: data.facts ?? null,
  };
}

/**
 * Map plugin soft-empty payloads (HTTP 200, no character) to not_logged_in.
 * Does not apply to /v1/health.
 */
function classifyNotInGameResponse(
  data: BridgeAgentResponse,
): Extract<BridgeResult, { ok: false }> | null {
  const facts = data.facts;
  if (facts) {
    if (facts.loaded === false) {
      return {
        ok: false,
        code: "not_logged_in",
        message:
          data.text?.trim() ||
          "No character is loaded (title screen, character select, or still loading).",
      };
    }
    // Session snapshot when not logged in — only { loggedIn: false }
    if (
      facts.loggedIn === false &&
      facts.name === undefined &&
      facts.territory === undefined &&
      facts.playerLoaded === undefined &&
      facts.ok === undefined
    ) {
      return {
        ok: false,
        code: "not_logged_in",
        message: data.text?.trim() || "Not logged in.",
      };
    }
  }

  const text = (data.text ?? "").trim().toLowerCase();
  if (
    text === "not logged in." ||
    text === "player state is not loaded." ||
    text.startsWith("not logged in")
  ) {
    return {
      ok: false,
      code: "not_logged_in",
      message: data.text.trim() || "Not logged in.",
    };
  }

  return null;
}
