// The steps of .github/workflows/release.yml: node scripts/release.mjs <check|pack|draft> <tag>
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

import { manifestLinks, parseTag, readNotes, readText, REPOSITORY } from "./plugins.mjs";

const [step, tag] = process.argv.slice(2);
const { plugin, version } = parseTag(tag);
const download = `release/${plugin}-${version}.zip`;
const run = (command, args) =>
  execFileSync(command, args, { encoding: "utf8", maxBuffer: 256 * 1024 * 1024 });

const steps = {
  check() {
    const built = /<Version>(.+?)<\/Version>/u.exec(
      readText(`plugins/${plugin}/${plugin}.csproj`),
    )?.[1];
    if (built !== `${version}.0`)
      throw new Error(`The project has version ${built}, not ${version}.0.`);
    readNotes(plugin, version);
    // The width and height in the header of a PNG.
    const icon = readFileSync(new URL(`../plugins/${plugin}/images/icon.png`, import.meta.url));
    if (
      icon.toString("latin1", 1, 4) !== "PNG" ||
      icon.readUInt32BE(16) !== 512 ||
      icon.readUInt32BE(20) !== 512
    )
      throw new Error("images/icon.png isn't a PNG of 512×512.");
  },

  pack() {
    const zip = `plugins/${plugin}/bin/Release/${plugin}/latest.zip`;
    const files = run("unzip", ["-Z1", zip]).trim().split("\n");
    const allowed = [
      /^[\w.]+\.dll$/u,
      new RegExp(`^${plugin}(\\.deps)?\\.json$`, "u"),
      /^(LICENSE|THIRD_PARTY_NOTICES\.md)$/u,
      /^images\/notify\/[\w-]+\.png$/u,
      /^runtimes\/win-x64\/native\/[\w.]+\.dll$/u,
      /^web\/(index\.html|favicon\.png|licenses\.md)$/u,
      /^web\/assets\/[\w-]+\.(js|css|woff2)$/u,
      /^web\/icons\/threads\/[\w-]+\.png$/u,
    ];
    const unexpected = files.filter((file) => !allowed.some((pattern) => pattern.test(file)));
    if (unexpected.length > 0) throw new Error(`Not meant for players: ${unexpected.join(", ")}`);
    for (const needed of [`${plugin}.dll`, `${plugin}.json`, "LICENSE", "THIRD_PARTY_NOTICES.md"])
      if (!files.includes(needed)) throw new Error(`${needed} is missing.`);
    const manifest = JSON.parse(run("unzip", ["-p", zip, `${plugin}.json`]));
    if (manifest.InternalName !== plugin || manifest.AssemblyVersion !== `${version}.0`)
      throw new Error(`The download has ${manifest.InternalName} ${manifest.AssemblyVersion}.`);
    for (const [link, url] of Object.entries(manifestLinks(plugin)))
      if (manifest[link] !== url)
        throw new Error(`${plugin}.json has ${link} ${manifest[link]}, not ${url}.`);
    // Libraries have paths of their own authors, and ours may have none.
    for (const file of files.filter((name) => name.startsWith("web/") || name.startsWith(plugin))) {
      const content = execFileSync("unzip", ["-p", zip, file], { maxBuffer: 256 * 1024 * 1024 });
      for (const encoding of ["latin1", "utf16le"])
        if (/\/home\/|\/Users\/|C:\\Users\\/u.test(content.toString(encoding)))
          throw new Error(`${file} has a path of the computer that built it.`);
    }
    mkdirSync("release", { recursive: true });
    copyFileSync(zip, download);
    const hash = createHash("sha256").update(readFileSync(download)).digest("hex");
    console.log(`${files.length} files\nsha256 ${hash}  ${download}`);
  },

  draft() {
    const { Name: name } = JSON.parse(readText(`plugins/${plugin}/${plugin}.json`));
    writeFileSync("release/notes.md", `${readNotes(plugin, version)}\n`);
    const options = `--repo ${REPOSITORY} --draft --verify-tag --notes-file release/notes.md`;
    run("gh", [
      "release",
      "create",
      tag,
      download,
      ...options.split(" "),
      "--title",
      `${name} ${version}`,
    ]);
  },
};

steps[step]();
