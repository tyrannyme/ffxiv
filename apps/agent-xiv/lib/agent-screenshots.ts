/** Game screenshots, kept in `.eve/agent-screenshots/` for the conversation and the model. */

import { randomBytes } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";

const MAX_FILES = 40;
const DIR_NAME = "agent-screenshots";

function agentScreenshotDir(): string {
  return path.join(process.cwd(), ".eve", DIR_NAME);
}

type SavedScreenshot = {
  id: string;
  /** App-relative URL served by `/api/agent-screenshots/[id]`. */
  imageUrl: string;
  bytes: number;
};

export async function saveAgentScreenshot(png: Buffer): Promise<SavedScreenshot> {
  const dir = agentScreenshotDir();
  await fs.mkdir(dir, { recursive: true });

  const id = `${Date.now().toString(36)}-${randomBytes(4).toString("hex")}`;
  await fs.writeFile(path.join(dir, `${id}.png`), png);
  await pruneAgentScreenshots(dir).catch(() => undefined);

  return {
    id,
    imageUrl: `/api/agent-screenshots/${id}`,
    bytes: png.length,
  };
}

export async function readAgentScreenshot(id: string): Promise<Buffer | null> {
  const safe = sanitizeScreenshotId(id);
  if (!safe) return null;
  const filePath = path.join(agentScreenshotDir(), `${safe}.png`);
  try {
    return await fs.readFile(filePath);
  } catch {
    return null;
  }
}

export async function deleteAgentScreenshot(id: string): Promise<void> {
  const safe = sanitizeScreenshotId(id);
  if (!safe) return;
  await fs.unlink(path.join(agentScreenshotDir(), `${safe}.png`)).catch((error: unknown) => {
    if (!isMissingFileError(error)) throw error;
  });
}

export function sanitizeScreenshotId(id: string): string | null {
  const trimmed = id.trim().replace(/\.png$/i, "");
  if (!/^[a-z0-9]+-[a-f0-9]+$/i.test(trimmed)) return null;
  return trimmed;
}

async function pruneAgentScreenshots(dir: string): Promise<void> {
  const entries = await fs.readdir(dir);
  const pngs = entries.filter((n) => n.endsWith(".png"));
  if (pngs.length <= MAX_FILES) return;

  const withStat = await Promise.all(
    pngs.map(async (name) => {
      const full = path.join(dir, name);
      const st = await fs.stat(full);
      return { full, mtime: st.mtimeMs };
    }),
  );
  withStat.sort((a, b) => a.mtime - b.mtime);
  const drop = withStat.slice(0, Math.max(0, withStat.length - MAX_FILES));
  await Promise.all(drop.map((f) => fs.unlink(f.full).catch(() => undefined)));
}

function isMissingFileError(error: unknown): error is NodeJS.ErrnoException {
  return error instanceof Error && "code" in error && error.code === "ENOENT";
}
