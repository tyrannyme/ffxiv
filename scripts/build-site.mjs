// Builds ffxiv.tyranny.me into site/dist: the page, the icons, and the list of plugins that Dalamud reads.
import { execFileSync } from "node:child_process";
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import { parseTag, PLUGINS, REPOSITORY } from "./plugins.mjs";

const SITE = "https://ffxiv.tyranny.me";
const root = fileURLToPath(new URL("../", import.meta.url));
const dist = join(root, "site/dist");

/** Published releases only: without a token GitHub doesn't show drafts, and with one they are skipped. */
async function readReleases() {
  const token = process.env.GH_TOKEN;
  const response = await fetch(`https://api.github.com/repos/${REPOSITORY}/releases?per_page=100`, {
    headers: {
      accept: "application/vnd.github+json",
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
  });
  if (!response.ok) throw new Error(`GitHub answered ${response.status}.`);
  return (await response.json()).filter((release) => !release.draft && !release.prerelease);
}

const toNumbers = (version) => version.split(".").map(Number);
const compareVersions = (a, b) => {
  const [x, y] = [toNumbers(a), toNumbers(b)];
  const index = x.findIndex((part, position) => part !== y[position]);
  return index < 0 ? 0 : x[index] - y[index];
};

/** The manifest in the download itself, so that the list can't say anything else. */
async function readManifest(asset, plugin) {
  const response = await fetch(asset.browser_download_url);
  if (!response.ok) throw new Error(`${asset.name} answered ${response.status}.`);
  const folder = mkdtempSync(join(tmpdir(), "ffxiv-site-"));
  try {
    const zip = join(folder, "plugin.zip");
    writeFileSync(zip, Buffer.from(await response.arrayBuffer()));
    return JSON.parse(execFileSync("unzip", ["-p", zip, `${plugin}.json`], { encoding: "utf8" }));
  } finally {
    rmSync(folder, { recursive: true });
  }
}

async function describe(plugin, releases) {
  const [newest] = releases
    .filter((release) => release.tag_name.startsWith(`${plugin}-v`))
    .map((release) => ({ release, version: parseTag(release.tag_name).version }))
    .toSorted((a, b) => compareVersions(b.version, a.version));
  if (!newest) return undefined;
  const { release, version } = newest;
  const asset = release.assets.find((candidate) => candidate.name === `${plugin}-${version}.zip`);
  if (!asset) throw new Error(`${release.tag_name} has no download.`);
  const manifest = await readManifest(asset, plugin);
  if (manifest.InternalName !== plugin || manifest.AssemblyVersion !== `${version}.0`)
    throw new Error(`${asset.name} has ${manifest.InternalName} ${manifest.AssemblyVersion}.`);
  if (!Number.isInteger(manifest.DalamudApiLevel))
    throw new Error(`${asset.name} has no API level.`);
  return {
    ...manifest,
    RepoUrl: `https://github.com/${REPOSITORY}`,
    IconUrl: `${SITE}/icons/${plugin}.png`,
    Changelog: release.body.trim(),
    LastUpdate: Math.floor(Date.parse(release.published_at) / 1000),
    DownloadCount: asset.download_count,
    DownloadLinkInstall: asset.browser_download_url,
    DownloadLinkUpdate: asset.browser_download_url,
    DownloadLinkTesting: asset.browser_download_url,
  };
}

const releases = await readReleases();
const list = (await Promise.all(PLUGINS.map((plugin) => describe(plugin, releases)))).filter(
  Boolean,
);

rmSync(dist, { force: true, recursive: true });
for (const name of readdirSync(join(root, "site")))
  if (name !== "wrangler.jsonc")
    cpSync(join(root, "site", name), join(dist, name), { recursive: true });
mkdirSync(join(dist, "icons"), { recursive: true });
for (const plugin of PLUGINS)
  cpSync(join(root, `plugins/${plugin}/images/icon.png`), join(dist, `icons/${plugin}.png`));
writeFileSync(join(dist, "repo.json"), `${JSON.stringify(list, undefined, 2)}\n`);

// The page shows how to install once everything it names can be installed.
const page = readFileSync(join(dist, "index.html"), "utf8");
if (!page.includes('data-released="false"'))
  throw new Error("The page can't show the install steps.");
if (list.length === PLUGINS.length)
  writeFileSync(
    join(dist, "index.html"),
    page.replace('data-released="false"', 'data-released="true"'),
  );
console.log(`${list.length} of ${PLUGINS.length} plugins can be installed.`);
