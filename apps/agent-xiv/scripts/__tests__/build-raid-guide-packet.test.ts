import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";

import { buildPacket, findExactNameRows } from "../build-raid-guide-packet";
import { parseCsv } from "../lib/csv.mjs";

void test("matches BNpcName candidates exactly without case sensitivity", () => {
  const rows = parseCsv("#,Singular\n10,Liavinne\n11,liavinne\n12,Liavinne Add\n");
  assert.deepEqual(
    findExactNameRows(rows, "LIAVINNE").map((row) => row["#"]),
    ["10", "11"],
  );
});

void test("collects a duty's route, boss names, and casts from the reference checkouts", async (t) => {
  const repos = await mkdtemp(join(tmpdir(), "agent-xiv-packet-"));
  t.after(() => rm(repos, { force: true, recursive: true }));
  const files = {
    "ffxiv-datamining/csv/en/BNpcName.csv": "#,Singular\n1500,Liavinne\n1501,spare body\n",
    "ffxiv-datamining/csv/en/Action.csv": "#,Name,Cast100ms\n900,Grim Halo,30\n",
    "AutoDuty/AutoDuty/Paths/(1040) Haukke Manor.json": JSON.stringify({
      Actions: [
        { Name: "MoveTo", Note: "" },
        { Name: "Boss", Note: "Liavinne" },
        { Name: "Boss", Note: "Spare Body" },
      ],
    }),
    "BossMod/BossMod/Modules/Haukke.cs": `
      public enum AID : uint { GrimHalo = 900 }
      [ModuleInfo(GroupType = BossModuleInfo.GroupType.CFC, GroupID = 6, NameID = 1500)]`,
    "BossMod/BossMod/Modules/Other.cs": `
      [ModuleInfo(GroupType = BossModuleInfo.GroupType.CFC, GroupID = 66, NameID = 1)]`,
  };
  for (const [path, contents] of Object.entries(files)) {
    const file = join(repos, path);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, contents);
  }

  const packet = await buildPacket(6, repos);

  assert.equal(packet.duty?.name, "Haukke Manor");
  assert.deepEqual(packet.route?.bossNotes, ["Liavinne", "Spare Body"]);
  assert.deepEqual(
    packet.bNpcNameCandidates.map((candidate) => candidate.rowIds),
    [["1500"], ["1501"]],
  );
  assert.deepEqual(
    packet.bossModModules.map((module) => module.path),
    ["BossMod/BossMod/Modules/Haukke.cs"],
  );
  assert.deepEqual(packet.actions, [{ id: 900, name: "Grim Halo", cast100ms: 30 }]);
});

void test("says which reference checkouts are missing", async () => {
  const packet = await buildPacket(6, join(tmpdir(), "agent-xiv-no-reference-repos"));
  assert.equal(packet.route, null);
  assert.equal(packet.diagnostics.filter((line) => line.startsWith("Missing local")).length, 4);
});
