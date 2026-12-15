// oxlint-disable-next-line import/no-unassigned-import -- marks this module as server-only to Next.js.
import "server-only";

import type { ClientSessionState, MessageStreamEvent } from "eve/client";
import { randomUUID } from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

import { type ChatThread, NEW_THREAD_TITLE } from "@/app/_components/chat-thread-store";
import {
  type AgentModelId,
  type AgentReasoningLevel,
  DEFAULT_AGENT_SETTINGS,
  readAgentSettings,
} from "@/lib/agent-settings";
import { DEFAULT_THREAD_ICON_ID, type ThreadIconId, isThreadIconId } from "@/lib/thread-icons";

const databaseDirectory = join(process.cwd(), ".eve");
const databasePath = join(databaseDirectory, "agent-xiv.sqlite");

type ThreadRow = {
  created_at: string;
  eve_session_id: string | null;
  id: string;
  icon: string;
  model: string;
  pinned: number;
  reasoning: string;
  stream_index: number | null;
  title: string;
  title_generated: number;
  updated_at: string;
};

const globalDatabase = globalThis as typeof globalThis & {
  agentXivThreadDatabase?: DatabaseSync;
  agentXivThreadDeletionSchemaReady?: boolean;
  agentXivThreadPinningSchemaReady?: boolean;
};

export type PendingThreadDeletion = {
  eveSessionId?: string;
  screenshotIds: string[];
  threadId: string;
};

function getDatabase() {
  if (globalDatabase.agentXivThreadDatabase !== undefined) {
    if (!globalDatabase.agentXivThreadPinningSchemaReady) {
      ensureThreadPinningSchema(globalDatabase.agentXivThreadDatabase);
      globalDatabase.agentXivThreadPinningSchemaReady = true;
    }
    if (!globalDatabase.agentXivThreadDeletionSchemaReady) {
      ensureThreadDeletionSchema(globalDatabase.agentXivThreadDatabase);
      globalDatabase.agentXivThreadDeletionSchemaReady = true;
    }
    return globalDatabase.agentXivThreadDatabase;
  }

  mkdirSync(databaseDirectory, { recursive: true });
  const database = new DatabaseSync(databasePath);
  database.exec("PRAGMA foreign_keys = ON");
  database.exec("PRAGMA journal_mode = WAL");
  database.exec(`
    CREATE TABLE IF NOT EXISTS threads (
      id TEXT PRIMARY KEY,
      icon TEXT NOT NULL,
      eve_session_id TEXT,
      stream_index INTEGER,
      model TEXT NOT NULL DEFAULT '${DEFAULT_AGENT_SETTINGS.model}',
      pinned INTEGER NOT NULL DEFAULT 0,
      reasoning TEXT NOT NULL DEFAULT '${DEFAULT_AGENT_SETTINGS.reasoning}',
      title TEXT NOT NULL,
      title_generated INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS thread_events (
      position INTEGER PRIMARY KEY AUTOINCREMENT,
      thread_id TEXT NOT NULL REFERENCES threads(id) ON DELETE CASCADE,
      event_id TEXT NOT NULL,
      event_json TEXT NOT NULL,
      UNIQUE(thread_id, event_id)
    );

    CREATE INDEX IF NOT EXISTS thread_events_thread_position
      ON thread_events(thread_id, position);
  `);

  ensureThreadPinningSchema(database);
  ensureThreadDeletionSchema(database);

  globalDatabase.agentXivThreadDatabase = database;
  globalDatabase.agentXivThreadPinningSchemaReady = true;
  globalDatabase.agentXivThreadDeletionSchemaReady = true;
  return database;
}

function ensureThreadDeletionSchema(database: DatabaseSync) {
  database.exec(`
    CREATE TABLE IF NOT EXISTS thread_deletions (
      thread_id TEXT PRIMARY KEY,
      eve_session_id TEXT,
      screenshot_ids_json TEXT NOT NULL DEFAULT '[]',
      requested_at TEXT NOT NULL,
      attempts INTEGER NOT NULL DEFAULT 0,
      last_error TEXT
    );
  `);
}

function ensureThreadPinningSchema(database: DatabaseSync) {
  const threadColumns = database.prepare("PRAGMA table_info(threads)").all() as { name: string }[];
  if (!threadColumns.some((column) => column.name === "pinned")) {
    database.exec("ALTER TABLE threads ADD COLUMN pinned INTEGER NOT NULL DEFAULT 0");
  }
  database.exec(`
    CREATE INDEX IF NOT EXISTS threads_pinned_updated_at
      ON threads(pinned DESC, updated_at DESC);
  `);
}

export function listThreads(): ChatThread[] {
  const rows = getDatabase()
    .prepare("SELECT * FROM threads ORDER BY pinned DESC, updated_at DESC")
    .all() as ThreadRow[];
  return rows.map(readThread);
}

export function createThread(input: Partial<ChatThread> = {}): ChatThread {
  const now = new Date().toISOString();
  const thread: ChatThread = {
    createdAt: input.createdAt ?? now,
    events: input.events ?? [],
    id: input.id ?? randomUUID(),
    icon: input.icon ?? DEFAULT_THREAD_ICON_ID,
    model: input.model ?? DEFAULT_AGENT_SETTINGS.model,
    pinned: input.pinned ?? false,
    reasoning: input.reasoning ?? DEFAULT_AGENT_SETTINGS.reasoning,
    session: input.session,
    title: input.title ?? NEW_THREAD_TITLE,
    titleGenerated: input.titleGenerated ?? false,
    updatedAt: input.updatedAt ?? now,
  };

  const database = getDatabase();
  database.exec("BEGIN IMMEDIATE");
  try {
    database
      .prepare(
        `INSERT OR IGNORE INTO threads
          (id, icon, eve_session_id, stream_index, model, pinned, reasoning, title, title_generated, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(
        thread.id,
        thread.icon,
        thread.session?.sessionId ?? null,
        thread.session?.streamIndex ?? null,
        thread.model,
        thread.pinned ? 1 : 0,
        thread.reasoning,
        thread.title,
        thread.titleGenerated ? 1 : 0,
        thread.createdAt,
        thread.updatedAt,
      );
    insertEvents(database, thread.id, thread.events);
    database.exec("COMMIT");
  } catch (error) {
    database.exec("ROLLBACK");
    throw error;
  }

  return getThread(thread.id) ?? thread;
}

export function getThread(threadId: string): ChatThread | undefined {
  const row = getDatabase().prepare("SELECT * FROM threads WHERE id = ?").get(threadId) as
    | ThreadRow
    | undefined;
  return row === undefined ? undefined : readThread(row);
}

export function threadExists(threadId: string) {
  return (
    getDatabase().prepare("SELECT 1 AS found FROM threads WHERE id = ?").get(threadId) !== undefined
  );
}

export function updateThread(
  threadId: string,
  input: {
    icon?: ThreadIconId;
    model?: AgentModelId;
    pinned?: boolean;
    reasoning?: AgentReasoningLevel;
    session?: ClientSessionState;
    title?: string;
    titleGenerated?: boolean;
    updatedAt?: string;
  },
) {
  const current = getThread(threadId);
  if (current === undefined) return undefined;

  const session = input.session ?? current.session;
  getDatabase()
    .prepare(
      `UPDATE threads
       SET icon = ?, eve_session_id = ?, stream_index = ?, model = ?, pinned = ?, reasoning = ?, title = ?, title_generated = ?, updated_at = ?
       WHERE id = ?`,
    )
    .run(
      input.icon ?? current.icon,
      session?.sessionId ?? null,
      session?.streamIndex ?? null,
      input.model ?? current.model,
      (input.pinned ?? current.pinned) ? 1 : 0,
      input.reasoning ?? current.reasoning,
      input.title ?? current.title,
      (input.titleGenerated ?? current.titleGenerated) ? 1 : 0,
      input.updatedAt ?? current.updatedAt,
      threadId,
    );

  return getThread(threadId);
}

export function updateGeneratedThreadMetadata(
  threadId: string,
  input: { icon: ThreadIconId; title: string },
) {
  const result = getDatabase()
    .prepare(
      `UPDATE threads
       SET icon = ?, title = ?, title_generated = 1
       WHERE id = ? AND title_generated = 0`,
    )
    .run(input.icon, input.title, threadId);
  return { applied: result.changes > 0, thread: getThread(threadId) };
}

export function appendThreadEvents(threadId: string, events: readonly MessageStreamEvent[]) {
  const database = getDatabase();
  const statement = database.prepare(
    `INSERT OR IGNORE INTO thread_events (thread_id, event_id, event_json)
     VALUES (?, ?, ?)`,
  );
  let inserted = 0;

  database.exec("BEGIN IMMEDIATE");
  try {
    for (const event of events) {
      inserted += Number(statement.run(threadId, event.meta.id, JSON.stringify(event)).changes);
    }
    if (inserted > 0) {
      database
        .prepare(
          `UPDATE threads
           SET stream_index = COALESCE(stream_index, 0) + ?, updated_at = ?
           WHERE id = ?`,
        )
        .run(inserted, events.at(-1)?.meta.at ?? new Date().toISOString(), threadId);
    }
    database.exec("COMMIT");
  } catch (error) {
    database.exec("ROLLBACK");
    throw error;
  }
}

export function replaceThreadEvents(
  threadId: string,
  events: readonly MessageStreamEvent[],
  session: ClientSessionState | undefined,
) {
  const database = getDatabase();
  database.exec("BEGIN IMMEDIATE");
  try {
    database.prepare("DELETE FROM thread_events WHERE thread_id = ?").run(threadId);
    insertEvents(database, threadId, events);
    database
      .prepare(
        `UPDATE threads
         SET eve_session_id = ?, stream_index = ?, updated_at = ?
         WHERE id = ?`,
      )
      .run(
        session?.sessionId ?? null,
        session?.streamIndex ?? null,
        new Date().toISOString(),
        threadId,
      );
    database.exec("COMMIT");
  } catch (error) {
    database.exec("ROLLBACK");
    throw error;
  }
}

export function queueThreadDeletion(threadId: string) {
  const database = getDatabase();
  const row = database.prepare("SELECT eve_session_id FROM threads WHERE id = ?").get(threadId) as
    | { eve_session_id: string | null }
    | undefined;
  if (row === undefined) return false;

  const eventRows = database
    .prepare("SELECT event_json FROM thread_events WHERE thread_id = ?")
    .all(threadId) as { event_json: string }[];
  const screenshotIds = collectScreenshotIds(eventRows.map((event) => event.event_json));

  database.exec("BEGIN IMMEDIATE");
  try {
    database
      .prepare(
        `INSERT INTO thread_deletions
          (thread_id, eve_session_id, screenshot_ids_json, requested_at, attempts, last_error)
         VALUES (?, ?, ?, ?, 0, NULL)
         ON CONFLICT(thread_id) DO UPDATE SET
           eve_session_id = excluded.eve_session_id,
           screenshot_ids_json = excluded.screenshot_ids_json,
           requested_at = excluded.requested_at,
           attempts = 0,
           last_error = NULL`,
      )
      .run(threadId, row.eve_session_id, JSON.stringify(screenshotIds), new Date().toISOString());
    database.prepare("DELETE FROM threads WHERE id = ?").run(threadId);
    database.exec("COMMIT");
  } catch (error) {
    database.exec("ROLLBACK");
    throw error;
  }
  return true;
}

export function listPendingThreadDeletions(): PendingThreadDeletion[] {
  const rows = getDatabase()
    .prepare(
      `SELECT thread_id, eve_session_id, screenshot_ids_json
       FROM thread_deletions
       ORDER BY requested_at`,
    )
    .all() as {
    eve_session_id: string | null;
    screenshot_ids_json: string;
    thread_id: string;
  }[];

  return rows.map((row) => ({
    eveSessionId: row.eve_session_id ?? undefined,
    screenshotIds: parseStringArray(row.screenshot_ids_json),
    threadId: row.thread_id,
  }));
}

export function completeThreadDeletion(threadId: string) {
  getDatabase().prepare("DELETE FROM thread_deletions WHERE thread_id = ?").run(threadId);
}

export function failThreadDeletion(threadId: string, error: unknown) {
  getDatabase()
    .prepare(
      `UPDATE thread_deletions
       SET attempts = attempts + 1, last_error = ?
       WHERE thread_id = ?`,
    )
    .run(error instanceof Error ? error.message : String(error), threadId);
}

function collectScreenshotIds(jsonValues: readonly string[]) {
  const ids = new Set<string>();
  const pattern = /\/api\/agent-screenshots\/([a-z0-9]+-[a-f0-9]+)/gi;
  for (const value of jsonValues) {
    for (const match of value.matchAll(pattern)) {
      if (match[1]) ids.add(match[1]);
    }
  }
  return [...ids];
}

function parseStringArray(value: string) {
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

function readThread(row: ThreadRow): ChatThread {
  const eventRows = getDatabase()
    .prepare("SELECT event_json FROM thread_events WHERE thread_id = ? ORDER BY position")
    .all(row.id) as { event_json: string }[];
  const events = eventRows.map(({ event_json }) => JSON.parse(event_json) as MessageStreamEvent);

  return {
    createdAt: row.created_at,
    events,
    id: row.id,
    icon: isThreadIconId(row.icon) ? row.icon : DEFAULT_THREAD_ICON_ID,
    // A model that a later version no longer offers falls back to the default.
    ...readAgentSettings(row),
    pinned: row.pinned === 1,
    session:
      row.eve_session_id === null
        ? undefined
        : { sessionId: row.eve_session_id, streamIndex: row.stream_index ?? events.length },
    title: row.title,
    titleGenerated: row.title_generated === 1,
    updatedAt: row.updated_at,
  };
}

function insertEvents(
  database: DatabaseSync,
  threadId: string,
  events: readonly MessageStreamEvent[],
) {
  const statement = database.prepare(
    `INSERT OR IGNORE INTO thread_events (thread_id, event_id, event_json)
     VALUES (?, ?, ?)`,
  );
  for (const event of events) statement.run(threadId, event.meta.id, JSON.stringify(event));
}
