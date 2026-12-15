// Draws the icons, the banner and the social picture from the files in art/. Needs Chrome or Chromium.
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const chrome = process.env.CHROME ?? "google-chrome";
const work = mkdtempSync(join(tmpdir(), "ffxiv-art-"));

const draw = (page, to, width, height) =>
  execFileSync(
    chrome,
    [
      "--headless",
      "--hide-scrollbars",
      "--allow-file-access-from-files",
      "--force-device-scale-factor=1",
      "--default-background-color=00000000",
      `--user-data-dir=${join(work, "profile")}`,
      `--window-size=${width},${height}`,
      `--screenshot=${join(root, to)}`,
      pathToFileURL(page).href,
    ],
    { stdio: "ignore" },
  );

const drawIcon = (icon, to, size) => {
  const page = join(work, "icon.html");
  const picture = pathToFileURL(join(root, "art", icon)).href;
  writeFileSync(
    page,
    `<body style="margin:0"><img src="${picture}" style="display:block;width:${size}px">`,
  );
  draw(page, to, size, size);
};

try {
  drawIcon("agent-xiv.svg", "plugins/AgentXiv/images/icon.png", 512);
  drawIcon("xiv-ntfy.svg", "plugins/XivNtfy/images/icon.png", 512);
  drawIcon("agent-xiv.svg", "plugins/AgentXiv/web/public/favicon.png", 256);
  draw(join(root, "art/xiv-ntfy-banner.html"), "plugins/XivNtfy/banner.png", 1280, 400);
  draw(join(root, "art/social.html"), "site/social.png", 1200, 630);
} finally {
  rmSync(work, { recursive: true });
}
