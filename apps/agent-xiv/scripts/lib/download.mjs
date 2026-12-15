import { access, mkdir, rename, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const APP_ROOT = join(dirname(fileURLToPath(import.meta.url)), "../..");
export const XIVAPI = "https://v2.xivapi.com/api";

const USER_AGENT = "agent-xiv/1.0 (+https://github.com/tyrannyme/ffxiv)";

/** @param {string | URL} url */
async function request(url) {
  const response = await fetch(url, {
    headers: { "User-Agent": USER_AGENT },
    signal: AbortSignal.timeout(120_000),
  });
  if (!response.ok) {
    throw new Error(`${url} failed: HTTP ${response.status}`, { cause: response.status });
  }
  return response;
}

/** @param {string | URL} url */
export async function fetchJson(url) {
  return (await request(url)).json();
}

/**
 * Saves a URL to a file. The file only appears once the download is complete.
 *
 * @param {string | URL} url
 * @param {string} file
 */
export async function download(url, file) {
  const bytes = new Uint8Array(await (await request(url)).arrayBuffer());
  await mkdir(dirname(file), { recursive: true });
  await writeFile(`${file}.tmp`, bytes);
  await rename(`${file}.tmp`, file);
}

/**
 * Downloads a game texture as PNG, converted by XIVAPI.
 *
 * @param {string} texture for example `ui/icon/061000/061801_hr1.tex`
 * @param {string} file
 */
export function downloadTexture(texture, file) {
  const url = new URL(`${XIVAPI}/asset`);
  url.searchParams.set("path", texture);
  url.searchParams.set("format", "png");
  return download(url, file);
}

/** @param {string} file */
export function exists(file) {
  return access(file).then(
    () => true,
    () => false,
  );
}

/**
 * Where a game icon lives: its texture in the game files and its path under `public/icons/ffxiv`.
 *
 * @param {number} id
 */
export function gameIcon(id) {
  const name = String(id).padStart(6, "0");
  const folder = `${name.slice(0, 3)}000`;
  return { texture: `ui/icon/${folder}/${name}_hr1.tex`, file: `${folder}/${name}.png` };
}

/**
 * Runs a job for every item, a few at a time. Failures don't stop the others; they are returned.
 *
 * @template T
 * @param {readonly T[]} items
 * @param {(item: T) => Promise<unknown>} job
 * @param {number} [limit]
 */
export async function forEachLimited(items, job, limit = 12) {
  const queue = [...items];
  /** @type {{ item: T, error: unknown }[]} */
  const failures = [];
  async function worker() {
    for (let item = queue.shift(); item !== undefined; item = queue.shift()) {
      try {
        // Each worker handles one item at a time; that is what limits the concurrency.
        // oxlint-disable-next-line no-await-in-loop
        await job(item);
      } catch (error) {
        failures.push({ item, error });
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return failures;
}

/**
 * Reports failed downloads. A missing file is normal, since the sheets name some icons that don't exist.
 * Anything else makes the script exit with an error; running it again retries only what is missing.
 *
 * @param {{ error: unknown }[]} failures
 */
export function reportFailures(failures) {
  const missing = failures.filter(isMissing).length;
  if (missing > 0) console.log(`  ${missing} don't exist on the server.`);

  const errors = failures.filter((failure) => !isMissing(failure));
  if (errors.length === 0) return;
  for (const { error } of errors.slice(0, 10)) {
    console.error(error instanceof Error ? error.message : error);
  }
  console.error(`${errors.length} downloads failed. Run the command again to retry them.`);
  process.exitCode = 1;
}

/** @param {{ error: unknown }} failure */
function isMissing({ error }) {
  return error instanceof Error && error.cause === 404;
}
