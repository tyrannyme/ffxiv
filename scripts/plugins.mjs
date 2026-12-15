import { readFileSync } from "node:fs";

/** The plugins that players can install, by internal name. */
export const PLUGINS = ["AgentXiv", "XivNtfy"];

export const REPOSITORY = "tyrannyme/ffxiv";

const SITE = "https://ffxiv.tyranny.me";

/** Links that Dalamud needs in the manifest. For an installed plugin it reads them only from the download. */
export const manifestLinks = (plugin) => ({
  RepoUrl: `https://github.com/${REPOSITORY}`,
  IconUrl: `${SITE}/icons/${plugin}.png`,
});

const root = new URL("../", import.meta.url);

export const readText = (path) => readFileSync(new URL(path, root), "utf8");

/** Splits a tag such as XivNtfy-v0.1.0. */
export function parseTag(tag) {
  const [, plugin, version] = /^(\w+)-v(\d+\.\d+\.\d+)$/u.exec(tag) ?? [];
  if (!PLUGINS.includes(plugin)) throw new Error(`"${tag}" isn't a plugin and a version.`);
  return { plugin, version };
}

/** What CHANGELOG.md says about one version. */
export function readNotes(plugin, version) {
  const sections = readText(`plugins/${plugin}/CHANGELOG.md`).split(/^## /mu).slice(1);
  const section = sections.find((candidate) => candidate.split("\n", 1)[0].trim() === version);
  const notes = section?.slice(section.indexOf("\n")).trim();
  if (!notes) throw new Error(`plugins/${plugin}/CHANGELOG.md says nothing about ${version}.`);
  return notes;
}
