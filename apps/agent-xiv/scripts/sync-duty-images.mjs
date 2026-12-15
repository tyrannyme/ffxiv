#!/usr/bin/env node
/**
 * Downloads each duty's Duty Finder banner into public/images/raid-mode/duties. They are © SQUARE ENIX,
 * so they are not in the repo. Files that are already there are skipped; pass --force to download them
 * again.
 */

import { join } from "node:path";

import { createJiti } from "jiti";

import {
  APP_ROOT,
  downloadTexture,
  exists,
  forEachLimited,
  gameIcon,
  reportFailures,
} from "./lib/download.mjs";

const OUT_DIR = join(APP_ROOT, "public/images/raid-mode/duties");
const force = process.argv.includes("--force");

const { GENERATED_DUTY_CATALOG } = await createJiti(import.meta.url).import(
  "../lib/raid-mode/generated/duty-catalog",
);
const duties = GENERATED_DUTY_CATALOG.filter((duty) => duty.bannerImageId);

let downloaded = 0;
let present = 0;
const failures = await forEachLimited(
  duties,
  async ({ cfcId, bannerImageId }) => {
    const file = join(OUT_DIR, `cfc-${cfcId}.png`);
    if (!force && (await exists(file))) {
      present += 1;
      return;
    }
    await downloadTexture(gameIcon(bannerImageId).texture, file);
    downloaded += 1;
  },
  6,
);

console.log(`Duty banners: ${downloaded} downloaded, ${present} already present.`);
reportFailures(failures);
