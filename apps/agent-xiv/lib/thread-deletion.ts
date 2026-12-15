// oxlint-disable-next-line import/no-unassigned-import -- marks this module as server-only to Next.js.
import "server-only";

import { promises as fs } from "node:fs";
import path from "node:path";

import { deleteAgentScreenshot } from "@/lib/agent-screenshots";
import {
  completeThreadDeletion,
  failThreadDeletion,
  listPendingThreadDeletions,
  type PendingThreadDeletion,
} from "@/lib/thread-db";

const workflowDataDirectory = path.join(process.cwd(), ".eve", ".workflow-data");
const RUN_ID_PATTERN = /^wrun_[A-Z0-9]+$/i;
const STREAM_ID_PATTERN = /^strm_[A-Z0-9_]+$/i;

const globalCleanup = globalThis as typeof globalThis & {
  agentXivThreadCleanup?: Promise<void>;
};

/** Never rejects, so callers need not wait for it. Failed deletions stay queued and are retried by the next call. */
export function processPendingThreadDeletions(origin: string) {
  // One run at a time; a deletion queued meanwhile gets its own run afterwards.
  const run = (globalCleanup.agentXivThreadCleanup ?? Promise.resolve())
    .then(() => runPendingThreadDeletions(origin))
    .catch((error: unknown) => {
      console.error("Failed to process deleted conversations", error);
    });
  globalCleanup.agentXivThreadCleanup = run;
  return run;
}

async function runPendingThreadDeletions(origin: string) {
  await Promise.all(
    listPendingThreadDeletions().map(async (deletion) => {
      try {
        await cleanupDeletion(origin, deletion);
        completeThreadDeletion(deletion.threadId);
      } catch (error) {
        failThreadDeletion(deletion.threadId, error);
        console.error(`Failed to finish deleting thread ${deletion.threadId}`, error);
      }
    }),
  );
}

async function cleanupDeletion(origin: string, deletion: PendingThreadDeletion) {
  if (deletion.eveSessionId) {
    await resetEveSession(origin, deletion.eveSessionId);
    await deleteLocalWorkflowSession(deletion.eveSessionId);
  }
  await Promise.all(deletion.screenshotIds.map(deleteAgentScreenshot));
}

async function resetEveSession(origin: string, sessionId: string) {
  if (!RUN_ID_PATTERN.test(sessionId)) throw new Error("Invalid Eve session ID in deletion queue.");
  const response = await fetch(
    new URL(`/eve/v1/session/${encodeURIComponent(sessionId)}/reset`, origin),
    {
      body: JSON.stringify({ reason: "thread_deleted" }),
      headers: { "Content-Type": "application/json" },
      method: "POST",
      signal: AbortSignal.timeout(5_000),
    },
  );
  if (!response.ok) throw new Error(`Eve session reset failed with status ${response.status}.`);
}

async function deleteLocalWorkflowSession(rootSessionId: string) {
  const runIds = await findRelatedRunIds(rootSessionId);
  if (runIds.size === 0) return;

  const hookIds = await collectHookIds(runIds);
  const streamIds = await collectStreamIds(runIds);
  const identifiers = new Set([...runIds, ...hookIds]);

  // Keep run, hook and stream indexes until every payload has been removed.
  // A failed unlink must leave enough information for the next queued retry.
  await Promise.all([
    removeFilesMatching("events", (name) => startsWithIdentifier(name, runIds)),
    removeFilesMatching("steps", (name) => startsWithIdentifier(name, runIds)),
    removeFilesMatching("waits", (name) => startsWithIdentifier(name, runIds)),
    removeHookArtifacts(identifiers),
    removeLockArtifacts(identifiers),
    ...[...streamIds]
      .filter((streamId) => STREAM_ID_PATTERN.test(streamId))
      .map((streamId) =>
        fs.rm(path.join(workflowDataDirectory, "streams", "chunks", streamId), {
          force: true,
          recursive: true,
        }),
      ),
  ]);

  // Remove children before their parents so a partial metadata cleanup can
  // still discover every remaining descendant from the root on retry.
  for (const runId of [...runIds].toReversed()) {
    await removeFilesMatching("hooks/by-run", (name) => name.startsWith(`${runId}-`));
    await fs
      .unlink(path.join(workflowDataDirectory, "streams", "runs", `${runId}.json`))
      .catch(ignoreMissingFile);
    await fs
      .unlink(path.join(workflowDataDirectory, "runs", `${runId}.json`))
      .catch(ignoreMissingFile);
  }
}

async function findRelatedRunIds(rootSessionId: string) {
  const runIds = new Set<string>([rootSessionId]);
  const records = await readJsonDirectory("runs");
  let changed = true;
  while (changed) {
    changed = false;
    for (const record of records) {
      const runId = readString(record.value, "runId");
      if (!runId || runIds.has(runId) || !RUN_ID_PATTERN.test(runId)) continue;
      const attributes = readRecord(record.value, "attributes");
      if (
        attributes &&
        Object.values(attributes).some((value) => typeof value === "string" && runIds.has(value))
      ) {
        runIds.add(runId);
        changed = true;
      }
    }
  }
  return runIds;
}

async function collectHookIds(runIds: ReadonlySet<string>) {
  const hookIds = new Set<string>();
  const directory = path.join(workflowDataDirectory, "hooks", "by-run");
  const names = (await safeReadDirectory(directory)).filter((name) =>
    startsWithIdentifier(name, runIds),
  );
  const values = await Promise.all(names.map((name) => readJsonFile(path.join(directory, name))));
  for (const value of values) {
    const hookId = readString(value, "hookId");
    if (hookId) hookIds.add(hookId);
  }
  return hookIds;
}

async function collectStreamIds(runIds: ReadonlySet<string>) {
  const streamIds = new Set<string>();
  const values = await Promise.all(
    [...runIds].map((runId) =>
      readJsonFile(path.join(workflowDataDirectory, "streams", "runs", `${runId}.json`)),
    ),
  );
  for (const value of values) {
    const streams = value && "streams" in value ? value.streams : undefined;
    if (Array.isArray(streams)) {
      for (const stream of streams) if (typeof stream === "string") streamIds.add(stream);
    }
  }
  return streamIds;
}

async function removeHookArtifacts(identifiers: ReadonlySet<string>) {
  const root = path.join(workflowDataDirectory, "hooks");
  await Promise.all(
    (await walkFiles(root)).map(async (file) => {
      if (path.relative(root, file).startsWith(`by-run${path.sep}`)) return;
      const nameMatches = [...identifiers].some((id) => path.basename(file).includes(id));
      if (nameMatches || (await fileContainsIdentifier(file, identifiers))) {
        await fs.unlink(file).catch(ignoreMissingFile);
      }
    }),
  );
}

async function removeLockArtifacts(identifiers: ReadonlySet<string>) {
  const root = path.join(workflowDataDirectory, ".locks");
  await Promise.all(
    (await walkFiles(root)).map((file) => {
      if ([...identifiers].some((id) => path.basename(file).includes(id))) {
        return fs.unlink(file).catch(ignoreMissingFile);
      }
      return Promise.resolve();
    }),
  );
}

async function removeFilesMatching(relativeDirectory: string, matches: (name: string) => boolean) {
  const directory = path.join(workflowDataDirectory, relativeDirectory);
  const names = await safeReadDirectory(directory);
  await Promise.all(
    names
      .filter(matches)
      .map((name) => fs.unlink(path.join(directory, name)).catch(ignoreMissingFile)),
  );
}

async function readJsonDirectory(relativeDirectory: string) {
  const directory = path.join(workflowDataDirectory, relativeDirectory);
  const names = await safeReadDirectory(directory);
  const values = await Promise.all(names.map((name) => readJsonFile(path.join(directory, name))));
  return values.flatMap((value, index) =>
    value && names[index] ? [{ name: names[index], value }] : [],
  );
}

async function readJsonFile(file: string) {
  try {
    const value: unknown = JSON.parse(await fs.readFile(file, "utf8"));
    return isRecord(value) ? value : undefined;
  } catch (error) {
    if (isMissingFileError(error)) return undefined;
    throw error;
  }
}

async function safeReadDirectory(directory: string) {
  try {
    return await fs.readdir(directory);
  } catch (error) {
    if (isMissingFileError(error)) return [];
    throw error;
  }
}

async function walkFiles(root: string): Promise<string[]> {
  let entries;
  try {
    entries = await fs.readdir(root, { withFileTypes: true });
  } catch (error) {
    if (isMissingFileError(error)) return [];
    throw error;
  }
  const nested = await Promise.all(
    entries.map((entry) => {
      const target = path.join(root, entry.name);
      return entry.isDirectory() ? walkFiles(target) : Promise.resolve([target]);
    }),
  );
  return nested.flat();
}

async function fileContainsIdentifier(file: string, identifiers: ReadonlySet<string>) {
  let content: string;
  try {
    content = await fs.readFile(file, "utf8");
  } catch (error) {
    if (isMissingFileError(error)) return false;
    throw error;
  }
  return [...identifiers].some((id) => content.includes(id));
}

function startsWithIdentifier(name: string, identifiers: ReadonlySet<string>) {
  return [...identifiers].some((id) => name.startsWith(`${id}-`));
}

function readRecord(value: Record<string, unknown>, key: string) {
  const nested = value[key];
  return isRecord(nested) ? nested : undefined;
}

function readString(value: Record<string, unknown> | undefined, key: string) {
  const candidate = value?.[key];
  return typeof candidate === "string" ? candidate : undefined;
}

function ignoreMissingFile(error: unknown) {
  if (!isMissingFileError(error)) throw error;
}

function isMissingFileError(error: unknown): error is NodeJS.ErrnoException {
  return error instanceof Error && "code" in error && error.code === "ENOENT";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
