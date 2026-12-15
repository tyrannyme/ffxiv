import assert from "node:assert/strict";
import { promises as fs } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { createJiti } from "jiti";

void test("thread storage rejects malformed imports and retries partial deletions", async (t) => {
  const originalCwd = process.cwd();
  const directory = await fs.mkdtemp(path.join(tmpdir(), "agent-xiv-threads-"));
  process.chdir(directory);
  const jiti = createJiti(import.meta.url, {
    tsconfigPaths: path.join(originalCwd, "tsconfig.json"),
    virtualModules: { "server-only": {} },
  });
  const db = await jiti.import<typeof import("../thread-db")>("../thread-db");
  const routes = await jiti.import<typeof import("../../app/api/threads/route")>(
    "../../app/api/threads/route",
  );
  const { processPendingThreadDeletions } =
    await jiti.import<typeof import("../thread-deletion")>("../thread-deletion");
  try {
    await t.test("malformed events and sessions return 400 without creating a thread", async () => {
      for (const input of [
        [],
        { session: null },
        { session: { sessionId: "../invalid", streamIndex: 0 } },
        { session: { sessionId: "wrun_TEST", streamIndex: -1 } },
        { session: { sessionId: "wrun_TEST", streamIndex: 0.5 } },
        { events: [null] },
        { events: [{}] },
        { events: [{ type: "message.received", meta: { id: "event" } }] },
      ]) {
        const response = await routes.POST(
          new Request("http://localhost/api/threads", {
            body: JSON.stringify(input),
            method: "POST",
          }),
        );
        assert.equal(response.status, 400, JSON.stringify(input));
      }
      assert.equal(db.listThreads().length, 0);
    });

    await t.test(
      "valid events survive creation and malformed replacements leave them intact",
      async () => {
        const event = {
          type: "message.received",
          meta: { id: "evt_TEST", at: new Date().toISOString() },
          data: { message: "Keep this conversation" },
        };
        const response = await routes.POST(
          new Request("http://localhost/api/threads", {
            body: JSON.stringify({ id: "valid-import", events: [event] }),
            method: "POST",
          }),
        );
        assert.equal(response.status, 201);
        const events = await jiti.import<
          typeof import("../../app/api/threads/[threadId]/events/route")
        >("../../app/api/threads/[threadId]/events/route");
        const context = { params: Promise.resolve({ threadId: "valid-import" }) };
        const rejected = await events.PUT(
          new Request("http://localhost/api/threads/valid-import/events", {
            body: JSON.stringify({
              events: [],
              session: { sessionId: "wrun_TEST", streamIndex: -1 },
            }),
            method: "PUT",
          }),
          context,
        );
        assert.equal(rejected.status, 400);
        assert.deepEqual(db.getThread("valid-import")?.events, [event]);
      },
    );

    await t.test("deletion retains discovery indexes when stream cleanup fails", async () => {
      const workflow = path.join(directory, ".eve", ".workflow-data");
      const write = async (relative: string, value: unknown) => {
        const target = path.join(workflow, relative);
        await fs.mkdir(path.dirname(target), { recursive: true });
        await fs.writeFile(target, JSON.stringify(value));
      };
      await write("runs/wrun_ROOT.json", { runId: "wrun_ROOT" });
      await write("runs/wrun_CHILD.json", {
        runId: "wrun_CHILD",
        attributes: { parent: "wrun_ROOT" },
      });
      await write("runs/wrun_OTHER.json", { runId: "wrun_OTHER" });
      for (const runId of ["wrun_ROOT", "wrun_CHILD"]) {
        await write(`streams/runs/${runId}.json`, { streams: [`strm_${runId}`] });
        await write(`streams/chunks/strm_${runId}/chunk`, { text: "private conversation" });
        await write(`hooks/by-run/${runId}-hook.json`, { hookId: `hook_${runId}` });
        await write(`hooks/by-token/token_${runId}.json`, { hookId: `hook_${runId}` });
      }
      const thread = db.createThread({ session: { sessionId: "wrun_ROOT", streamIndex: 0 } });
      assert.equal(db.queueThreadDeletion(thread.id), true);
      assert.equal(db.getThread(thread.id), undefined);
      const originalRm = fs.rm;
      let fail = true;
      t.mock.method(globalThis, "fetch", () => Promise.resolve(Response.json({ ok: true })));
      t.mock.method(console, "error", () => {});
      t.mock.method(fs, "rm", async (...args: Parameters<typeof fs.rm>) => {
        if (fail && String(args[0]).endsWith("strm_wrun_CHILD")) {
          throw new Error("Simulated stream cleanup failure");
        }
        return originalRm(...args);
      });

      await processPendingThreadDeletions("http://localhost");
      assert.equal(db.listPendingThreadDeletions().length, 1);
      for (const runId of ["wrun_ROOT", "wrun_CHILD"]) {
        await fs.access(path.join(workflow, `runs/${runId}.json`));
        await fs.access(path.join(workflow, `streams/runs/${runId}.json`));
        await fs.access(path.join(workflow, `hooks/by-run/${runId}-hook.json`));
      }
      fail = false;
      await processPendingThreadDeletions("http://localhost");
      assert.equal(db.listPendingThreadDeletions().length, 0);
      for (const runId of ["wrun_ROOT", "wrun_CHILD"]) {
        for (const relative of [
          `runs/${runId}.json`,
          `streams/runs/${runId}.json`,
          `streams/chunks/strm_${runId}`,
          `hooks/by-run/${runId}-hook.json`,
          `hooks/by-token/token_${runId}.json`,
        ]) {
          await assert.rejects(fs.access(path.join(workflow, relative)), { code: "ENOENT" });
        }
      }
      await fs.access(path.join(workflow, "runs/wrun_OTHER.json"));
      t.mock.restoreAll();
    });
  } finally {
    t.mock.restoreAll();
    process.chdir(originalCwd);
    await fs.rm(directory, { recursive: true, force: true });
  }
});
