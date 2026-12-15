import assert from "node:assert/strict";
import test from "node:test";
import { createJiti } from "jiti";

const jiti = createJiti(import.meta.url, {
  tsconfigPaths: true,
  virtualModules: { "server-only": {} },
});
const { GET } = await jiti.import<typeof import("../../app/api/threads/stream/route")>(
  "../../app/api/threads/stream/route",
);
const { publishThreadChange } =
  await jiti.import<typeof import("../thread-change-events")>("../thread-change-events");

void test("cancelling a thread stream cleans up without closing it twice", async () => {
  const controller = new AbortController();
  const response = GET(
    new Request("http://localhost/api/threads/stream?client=tab", {
      signal: controller.signal,
    }),
  );
  const reader = response.body!.getReader();
  await reader.read();
  await reader.cancel();
  controller.abort();
  assert.doesNotThrow(() => publishThreadChange("another-tab"));
});

void test("streams without a client ID receive the initial revision and anonymous changes", async () => {
  const response = GET(new Request("http://localhost/api/threads/stream"));
  const reader = response.body!.getReader();
  try {
    const first = await reader.read();
    assert.match(new TextDecoder().decode(first.value), /^data: /);
    publishThreadChange();
    const second = await reader.read();
    assert.match(new TextDecoder().decode(second.value), /^data: /);
  } finally {
    await reader.cancel();
  }
});

void test("an already aborted request returns a closed stream", async () => {
  const response = GET(
    new Request("http://localhost/api/threads/stream?client=tab", {
      signal: AbortSignal.abort(),
    }),
  );
  assert.equal((await response.body!.getReader().read()).done, true);
});

void test("streams skip their own changes and close on request abort", async () => {
  const controller = new AbortController();
  const response = GET(
    new Request("http://localhost/api/threads/stream?client=tab", {
      signal: controller.signal,
    }),
  );
  const reader = response.body!.getReader();
  await reader.read();
  publishThreadChange("tab");
  publishThreadChange("another-tab");
  assert.match(new TextDecoder().decode((await reader.read()).value), /another-tab/);
  controller.abort();
  assert.equal((await reader.read()).done, true);
});
