import { spawn } from "node:child_process";
import { readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));

async function entries(relativePath) {
  try {
    return await readdir(new URL(relativePath, import.meta.url));
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

const [developmentState, runs] = await Promise.all([
  entries("../.eve/dev-runtime/"),
  entries("../.eve/.workflow-data/runs/"),
]);
if (developmentState.length > 0 && runs.some((name) => name.endsWith(".json"))) {
  console.error(
    "This checkout contains Eve development sessions. Use pnpm dev (pnpm app from the repository root) to resume them. " +
      "Production startup requires a separate checkout with its own .eve directory.",
  );
  process.exit(1);
}

const children = new Set();
let stopping = false;
let shutdownTimer;

function stop(exitCode) {
  if (stopping) return;
  stopping = true;
  process.exitCode = exitCode;
  for (const child of children) child.kill("SIGTERM");
  shutdownTimer = setTimeout(() => {
    for (const child of children) child.kill("SIGKILL");
  }, 5_000);
  shutdownTimer.unref();
}

function start(label, script, args) {
  const child = spawn(
    process.execPath,
    [fileURLToPath(new URL(script, import.meta.url)), ...args],
    {
      cwd: root,
      env: { ...process.env, EVE_NEXT_PRODUCTION_PORT: "7415" },
      stdio: "inherit",
    },
  );
  children.add(child);
  child.once("error", (error) => {
    console.error(`Could not start ${label}:`, error);
    stop(1);
  });
  child.once("exit", (code, signal) => {
    children.delete(child);
    if (!stopping) {
      console.error(`${label} stopped (${signal ?? code ?? "unknown"}). Shutting down.`);
      stop(code || 1);
    }
    if (children.size === 0) clearTimeout(shutdownTimer);
  });
}

process.once("SIGINT", () => stop(130));
process.once("SIGTERM", () => stop(143));

start("Eve", "../node_modules/eve/bin/eve.js", ["start", "--host", "127.0.0.1", "--port", "7415"]);
start("Next.js", "../node_modules/next/dist/bin/next", [
  "start",
  "--hostname",
  "127.0.0.1",
  "--port",
  "7414",
]);
