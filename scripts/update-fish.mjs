// Writes plugins/AgentXiv/Game/fish.tsv from Carbuncle Plushy's fish data: node scripts/update-fish.mjs
// To take newer data, change the commit and the checksum, and compare the fish that changed with a second source.
import { createHash } from "node:crypto";
import { writeFile } from "node:fs/promises";

const COMMIT = "f5a51e5d3eb0eccb9a5e25899397e0d9cb5a6f66";
const SHA256 = "749f2644c9b5cfac0d022c2a0e80835f69c74147a20373c4af5e9a4e75a64b4a";
const REPOSITORY = "icykoneko/ff14-fish-tracker-app";

// GatherBuddy (github.com/Ottermandias/GatherBuddy at a33f3af1c0ef37f34431f7ab6343c7751a2128c1) gives another time or
// weather for these. Nobody can say which is right, so neither ships.
const DISPUTED = new Set([4918, 8772, 14218, 23055, 23056, 24203, 44344]);

const response = await fetch(
  `https://raw.githubusercontent.com/${REPOSITORY}/${COMMIT}/js/app/data.js`,
);
if (!response.ok) throw new Error(`The fish data answered ${response.status}.`);
const source = await response.text();
const checksum = createHash("sha256").update(source).digest("hex");
if (checksum !== SHA256) throw new Error(`The fish data has changed: ${checksum}`);

// The file is JavaScript with all fish on the line after this one.
const lines = source.split("\n");
const fish = Object.values(
  JSON.parse(`{${lines[lines.indexOf("  FISH: {") + 1].trim().replace(/,$/u, "")}}`),
);

const columns = {
  id: (item) => item._id,
  disputed: (item) => Number(DISPUTED.has(item._id)),
  from: (item) => (DISPUTED.has(item._id) ? 0 : item.startHour),
  until: (item) => (DISPUTED.has(item._id) ? 24 : item.endHour),
  weather: (item) => (DISPUTED.has(item._id) ? "" : item.weatherSet.join(" ")),
  before: (item) => (DISPUTED.has(item._id) ? "" : item.previousWeatherSet.join(" ")),
  // Two baits that both work are written as 1|2.
  bait: (item) => (item.bestCatchPath ?? []).map((bait) => [bait].flat().join("|")).join(" "),
  first: (item) => item.predators.map(([id, count]) => `${id}x${count}`).join(" "),
  intuition: (item) => item.intuitionLength ?? "",
  hookset: (item) => item.hookset ?? "",
  tug: (item) => item.tug ?? "",
  snagging: (item) => Number(item.snagging === true),
  lure: (item) => item.lure ?? "",
  spot: (item) => item.location ?? "",
};
const rows = fish
  .toSorted((a, b) => a._id - b._id)
  .map((item) =>
    Object.values(columns)
      .map((read) => read(item))
      .join("\t"),
  );
await writeFile(
  new URL("../plugins/AgentXiv/Game/fish.tsv", import.meta.url),
  [
    `# Made by scripts/update-fish.mjs from https://github.com/${REPOSITORY} at ${COMMIT}.`,
    "# MIT, Copyright (c) 2019 icykoneko. What its players found out: hours in Eorzea, and the game's numbers for weather, items and places.",
    Object.keys(columns).join("\t"),
    ...rows,
    "",
  ].join("\n"),
);
console.log(`${rows.length} fish`);
