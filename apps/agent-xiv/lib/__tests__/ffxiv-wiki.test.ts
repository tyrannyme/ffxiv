import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

import { getWikiPage, WIKI_PAGE_CACHE_TTL_MS } from "../ffxiv-wiki";

void test("caches successful wiki pages for one week and applies maxChars after the cache", async () => {
  assert.equal(WIKI_PAGE_CACHE_TTL_MS, 7 * 24 * 60 * 60 * 1000);

  const originalCwd = process.cwd();
  const originalFetch = globalThis.fetch;
  const workingDirectory = mkdtempSync(join(tmpdir(), "agent-xiv-wiki-cache-"));
  let fetchCount = 0;

  process.chdir(workingDirectory);
  globalThis.fetch = async () => {
    fetchCount += 1;
    return Response.json({
      parse: {
        pageid: 42,
        title: "Cache Success Test",
        text: { "*": "<p>abcdefghijklmnopqrstuvwxyz</p>" },
      },
    });
  };

  try {
    const short = await getWikiPage("Cache Success Test", 10, AbortSignal.timeout(1_000));
    const long = await getWikiPage("Cache_Success_Test", 20, AbortSignal.timeout(1_000));

    assert.equal(fetchCount, 1);
    assert.equal("error" in short, false);
    assert.equal("error" in long, false);
    if (!("error" in short) && !("error" in long)) {
      assert.equal(short.text, "abcdefghij\n\n[truncated]");
      assert.equal(long.text, "abcdefghijklmnopqrst\n\n[truncated]");
    }
  } finally {
    globalThis.fetch = originalFetch;
    process.chdir(originalCwd);
    rmSync(workingDirectory, { recursive: true, force: true });
  }
});

void test("does not cache MediaWiki error results", async () => {
  const originalFetch = globalThis.fetch;
  let fetchCount = 0;

  globalThis.fetch = async () => {
    fetchCount += 1;
    return Response.json({ error: { code: "missingtitle", info: "The page does not exist." } });
  };

  try {
    const first = await getWikiPage("Cache Failure Test", 8_000, AbortSignal.timeout(1_000));
    const second = await getWikiPage("Cache Failure Test", 8_000, AbortSignal.timeout(1_000));

    assert.equal(fetchCount, 2);
    assert.deepEqual(first, {
      title: "Cache Failure Test",
      error: "The page does not exist.",
    });
    assert.deepEqual(second, first);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
