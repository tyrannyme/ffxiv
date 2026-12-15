import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { promises as fs } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

async function fixture() {
  const root = await fs.mkdtemp(path.join(tmpdir(), "agent-xiv-start-"));
  await fs.mkdir(path.join(root, "scripts"));
  await fs.copyFile(new URL("../start.mjs", import.meta.url), path.join(root, "scripts/start.mjs"));
  return root;
}

void test("production startup refuses development workflows before launching either server", async () => {
  const root = await fixture();
  try {
    for (const directory of [".eve/dev-runtime", ".eve/.workflow-data/runs"]) {
      await fs.mkdir(path.join(root, directory), { recursive: true });
      await fs.writeFile(path.join(root, directory, "record.json"), "{}");
    }
    const child = spawn(process.execPath, [path.join(root, "scripts/start.mjs")]);
    let errors = "";
    child.stderr.on("data", (data: Buffer) => {
      errors += data.toString();
    });
    const [code] = await once(child, "exit");
    assert.equal(code, 1);
    assert.match(errors, /Use pnpm dev/);
    assert.doesNotMatch(errors, /Cannot find module/);
  } finally {
    await fs.rm(root, { recursive: true, force: true });
  }
});

void test("a failed server stops its sibling and propagates the exit code", async () => {
  const root = await fixture();
  try {
    const eve = path.join(root, "node_modules/eve/bin/eve.js");
    const next = path.join(root, "node_modules/next/dist/bin/next");
    await fs.mkdir(path.dirname(eve), { recursive: true });
    await fs.mkdir(path.dirname(next), { recursive: true });
    await fs.writeFile(
      eve,
      `
      const fs = require('node:fs');
      fs.writeFileSync('eve.pid', String(process.pid));
      setInterval(() => {}, 1000);
    `,
    );
    await fs.writeFile(
      next,
      `
      const fs = require('node:fs');
      const timer = setInterval(() => {
        if (fs.existsSync('eve.pid')) { clearInterval(timer); process.exit(42); }
      }, 10);
    `,
    );
    const child = spawn(process.execPath, [path.join(root, "scripts/start.mjs")], {
      stdio: "ignore",
    });
    const [code] = await once(child, "exit");
    assert.equal(code, 42);
    const evePid = Number(await fs.readFile(path.join(root, "eve.pid"), "utf8"));
    assert.throws(() => process.kill(evePid, 0), { code: "ESRCH" });
  } finally {
    await fs.rm(root, { recursive: true, force: true });
  }
});
