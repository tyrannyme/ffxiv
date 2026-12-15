import { mkdir, readFile, readdir, rename, writeFile } from "node:fs/promises";
import { join } from "node:path";

import { raidGuideArtifactSchema } from "./schema";
import type { RaidGuideArtifact } from "./types";

const STORE_DIR = join(process.cwd(), ".eve", "raid-guides");

export async function readRuntimeRaidGuideArtifacts(): Promise<RaidGuideArtifact[]> {
  let filenames: string[];
  try {
    filenames = (await readdir(STORE_DIR)).filter((filename) => filename.endsWith(".json"));
  } catch (error) {
    if (isMissing(error)) return [];
    throw error;
  }

  const artifacts = await Promise.all(
    filenames.map(async (filename): Promise<RaidGuideArtifact | null> => {
      try {
        const parsed = raidGuideArtifactSchema.safeParse(
          JSON.parse(await readFile(join(STORE_DIR, filename), "utf8")),
        );
        return parsed.success ? parsed.data : null;
      } catch {
        // A malformed local artifact cannot take the Raid Mode library down.
        return null;
      }
    }),
  );
  return artifacts.filter((artifact): artifact is RaidGuideArtifact => artifact !== null);
}

export async function writeRuntimeRaidGuideArtifact(artifact: RaidGuideArtifact) {
  const validated = raidGuideArtifactSchema.parse(artifact);
  await mkdir(STORE_DIR, { recursive: true });
  const filename = `cfc-${validated.duty.cfcId}.json`;
  const destination = join(STORE_DIR, filename);
  const temporary = join(STORE_DIR, `.${filename}.${process.pid}.${Date.now()}.tmp`);
  await writeFile(temporary, `${JSON.stringify(validated, null, 2)}\n`, "utf8");
  await rename(temporary, destination);
  return destination;
}

function isMissing(error: unknown): error is NodeJS.ErrnoException {
  return error instanceof Error && "code" in error && error.code === "ENOENT";
}
