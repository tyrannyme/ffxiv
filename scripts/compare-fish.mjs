// Compares plugins/AgentXiv/Game/fish.tsv with GatherBuddy, and prints each fish that differs: node scripts/compare-fish.mjs
// Run it after scripts/update-fish.mjs. Both get what players found out from their own community, so they count as two sources.
import { readFile } from "node:fs/promises";

const COMMIT = "a33f3af1c0ef37f34431f7ab6343c7751a2128c1";
const FOLDER = "GatherBuddy.GameData/Data/Fish";

const list = await read(
  `https://api.github.com/repos/Ottermandias/GatherBuddy/contents/${FOLDER}?ref=${COMMIT}`,
);
const files = JSON.parse(list).filter(({ name }) => /^Data[\d.]+\.cs$/u.test(name));
const code = await Promise.all(files.map(({ download_url }) => read(download_url)));

const theirs = new Map();
for (const [, id, facts] of code
  .join("\n")
  .matchAll(/data\.Apply\s*\((\d+),\s*Patch\.\w+\)(.*?);/gsu)) {
  const numbers = (call) =>
    (new RegExp(`\\.${call}\\s*\\(([^;]*?)\\)\\s*(?=\\.|$|//)`, "su").exec(facts)?.[1] ?? "").match(
      /\d+/gu,
    ) ?? [];
  const [from = 0, until = 1440] = numbers("Time").map(Number);
  const first = numbers("Predators").slice(1);
  theirs.set(id, {
    hours: until - from >= 1440 ? "always" : `${from / 60}-${(until / 60) % 24}`,
    weather: sort(numbers("Weather")),
    before: sort(numbers("Transition")),
    first: sort(
      first.filter((_, at) => at % 2 === 0).map((fish, at) => `${fish}x${first[at * 2 + 1]}`),
    ),
  });
}

const table = await readFile(new URL("../plugins/AgentXiv/Game/fish.tsv", import.meta.url), "utf8");
let compared = 0;
for (const line of table.split("\n").filter((row) => /^\d/u.test(row))) {
  const [id, disputed, from, until, weather, before, , first] = line.split("\t");
  const other = theirs.get(id);
  if (!other) {
    console.log(`${id}: not in GatherBuddy`);
    continue;
  }
  compared += 1;
  const ours = {
    hours: until - from >= 24 ? "always" : `${Number(from)}-${Number(until) % 24}`,
    weather: sort(weather.split(" ")),
    before: sort(before.split(" ")),
    first: sort(first.split(" ")),
  };
  const different = Object.keys(ours).filter((fact) => ours[fact] !== other[fact]);
  if (different.length > 0)
    console.log(
      `${id}${disputed === "1" ? " (disputed)" : ""}: ${different.map((fact) => `${fact} ${ours[fact] || "none"}, GatherBuddy ${other[fact] || "none"}`).join("; ")}`,
    );
}
console.log(`${compared} fish compared.`);

async function read(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} answered ${response.status}.`);
  return response.text();
}

function sort(values) {
  return values.filter(Boolean).toSorted().join(" ");
}
