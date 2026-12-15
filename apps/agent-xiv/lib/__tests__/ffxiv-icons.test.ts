import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { after } from "node:test";

import { resolveFfxivIconAsset } from "../ffxiv-icons/assets";
import {
  inlineFfxivIconMarkdown,
  parseInlineFfxivIconUrl,
  stripInlineFfxivIconMarkdown,
} from "../ffxiv-icons/inline-markdown";

// The search module looks for the synced index under the working directory.
const root = mkdtempSync(join(tmpdir(), "agent-xiv-icons-"));
const workingDirectory = process.cwd();
process.chdir(root);
const { isFfxivIconRelevantToLabel, isKnownFfxivIconAssetId, searchFfxivIcons } =
  await import("../ffxiv-icons/search");

after(() => {
  process.chdir(workingDirectory);
  rmSync(root, { force: true, recursive: true });
});

function writeSyncedIndex() {
  mkdirSync(join(root, "data", "ffxiv"), { recursive: true });
  writeFileSync(
    join(root, "data", "ffxiv", "icon-index.json"),
    JSON.stringify({
      schemaVersion: 1,
      entries: [
        action(43, "Holmgang", "game:266", ["WAR"], ["Warrior"], []),
        action(7393, "The Blackest Night", "game:3081", ["DRK"], ["Dark Knight"], ["tbn"]),
        action(7531, "Rampart", "game:801", ["PLD", "WAR"], ["Paladin", "Warrior"], []),
      ],
    }),
  );
}

function action(
  rowId: number,
  name: string,
  assetId: string,
  jobs: string[],
  jobNames: string[],
  aliases: string[],
) {
  return {
    id: `action:${rowId}`,
    assetId,
    kind: "action",
    rowId,
    name,
    jobs,
    jobNames,
    playerAction: true,
    aliases,
  };
}

void test("searches the built-in icons before the game data is synced", () => {
  assert.equal(searchFfxivIcons("tankbuster", { limit: 1 })[0]?.assetId, "marker:tankbuster");
  assert.equal(isKnownFfxivIconAssetId("game:266"), false);
  writeSyncedIndex();
  assert.equal(isKnownFfxivIconAssetId("game:266"), true);
});

void test("finds a player action by natural job context and returns a renderable asset", () => {
  const [hit] = searchFfxivIcons("Holmgang WAR", { kinds: ["action"], limit: 3 });
  assert.ok(hit);
  assert.equal(hit.name, "Holmgang");
  assert.equal(hit.playerAction, true);
  assert.ok(hit.jobs?.includes("WAR"));
  assert.equal(hit.assetId, "game:266");
  assert.equal(resolveFfxivIconAsset(hit.assetId)?.path, "/icons/ffxiv/000000/000266.png");
});

void test("finds an action by its initialism", () => {
  const [hit] = searchFfxivIcons("TBN", { kinds: ["action"], limit: 1 });
  assert.ok(hit);
  assert.equal(hit.name, "The Blackest Night");
  assert.equal(hit.assetId, "game:3081");
});

void test("searches non-sheet FFXIV asset families through the same API", () => {
  const [tankbuster] = searchFfxivIcons("tankbuster", { limit: 1 });
  const [whiteMage] = searchFfxivIcons("white mage", { kinds: ["actor"], limit: 1 });
  const [trial] = searchFfxivIcons("trial", { kinds: ["duty"], limit: 1 });

  assert.equal(tankbuster?.assetId, "marker:tankbuster");
  assert.equal(whiteMage?.assetId, "actor:WHM");
  assert.equal(trial?.assetId, "duty:trial");
});

void test("tolerates the natural qualifier words models add to visual searches", () => {
  const cases = {
    "tank role": "actor:tank",
    "healer role": "actor:healer",
    "stack marker": "shape:ff-stack",
    "tankbuster marker": "marker:tankbuster",
    "gaze marker": "marker:eye",
  } as const;

  for (const [query, assetId] of Object.entries(cases)) {
    assert.equal(searchFfxivIcons(query, { limit: 1 })[0]?.assetId, assetId, query);
  }
});

void test("finds player-facing social, currency, content, and travel concepts", () => {
  const cases = [
    ["sprout", "social", "game:61523"],
    ["mentor", "social", "game:61540"],
    ["RP", "social", "game:61545"],
    ["gemstones", "currency", "game:65071"],
    ["poetics", "currency", "game:65023"],
    ["orange crafting scrip", "currency", "game:65110"],
    ["FATE", "content", "game:61809"],
    ["Aetheryte", "travel", "game:60453"],
    ["marketboard", "travel", "game:60570"],
    ["world visit", "social", "game:61535"],
  ] as const;

  for (const [query, kind, assetId] of cases) {
    const [hit] = searchFfxivIcons(query, { kinds: [kind], limit: 1 });
    assert.equal(hit?.assetId, assetId, query);
    assert.ok(hit && resolveFfxivIconAsset(hit.assetId), query);
  }
});

void test("semantic aliases remain valid labels for generated UI", () => {
  assert.equal(isFfxivIconRelevantToLabel("game:61523", "Sprout"), true);
  assert.equal(isFfxivIconRelevantToLabel("game:61545", "RP"), true);
  assert.equal(isFfxivIconRelevantToLabel("game:65071", "Gemstones"), true);
  assert.equal(isFfxivIconRelevantToLabel("game:61809", "FATE"), true);
});

void test("emits safe inline prose tokens without leaking them into copied text", () => {
  const token = inlineFfxivIconMarkdown("game:61523");
  assert.equal(token, "![](/ffxiv-icon/game%3A61523)");
  assert.equal(parseInlineFfxivIconUrl("/ffxiv-icon/game%3A61523"), "game:61523");
  assert.equal(parseInlineFfxivIconUrl("/ffxiv-icon/../../secrets"), undefined);
  assert.equal(
    stripInlineFfxivIconMarkdown(`${token} Sprout players have a green leaf icon.`),
    "Sprout players have a green leaf icon.",
  );
});

void test("only indexed IDs pass server-side generated UI validation", () => {
  assert.equal(isKnownFfxivIconAssetId("game:266"), true);
  assert.equal(isKnownFfxivIconAssetId("actor:WAR"), true);
  assert.equal(isKnownFfxivIconAssetId("game:999999"), false);
  assert.equal(isKnownFfxivIconAssetId("../../secrets"), false);
});

void test("rejects a real but semantically misleading icon selection", () => {
  assert.equal(isFfxivIconRelevantToLabel("actor:tank", "Tank"), true);
  assert.equal(isFfxivIconRelevantToLabel("shape:ff-stack", "Stack"), true);
  assert.equal(isFfxivIconRelevantToLabel("marker:eye", "Gaze"), true);
  assert.equal(isFfxivIconRelevantToLabel("game:266", "Holmgang"), true);
  assert.equal(isFfxivIconRelevantToLabel("marker:tankbuster", "Tank"), false);
});
