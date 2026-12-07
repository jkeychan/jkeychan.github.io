// Saves a local PDF copy of every external link so the site still has
// something valid to point to if the original moves or disappears.
// Existing copies are kept. `--refresh` re-captures them; any other arguments
// limit the run to links containing that text, e.g. `npm run archive -- --refresh acm.org`.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { chromium, type Page } from "playwright";
import {
  ARCHIVE_DIR,
  MANIFEST_PATH,
  archiveFileName,
  collectLinks,
  isPdfUrl,
  originalUrl,
  withoutWaybackToolbar,
} from "./links.ts";

// Bot-protection pages served to headless browsers instead of the content.
const BLOCKED =
  /performing security verification|access denied|waf error|just a moment|checking connection|attention required/i;

const args = process.argv.slice(2);
const refresh = args.includes("--refresh");
const only = args.filter((a) => !a.startsWith("--"));
const manifest: Record<string, string> = {};

/** Loads the page and returns true if it shows real content, not a block page. */
async function load(page: Page, url: string): Promise<boolean> {
  const res = await page.goto(url, {
    waitUntil: "domcontentloaded",
    timeout: 90_000,
  });
  if (res && res.status() >= 400 && res.status() !== 403) {
    throw new Error(`HTTP ${res.status()}`);
  }
  await page
    .waitForLoadState("networkidle", { timeout: 15_000 })
    .catch(() => {});
  const text = await page.locator("body").innerText();
  return text.trim().length > 200 && !BLOCKED.test(text.slice(0, 500));
}

mkdirSync(ARCHIVE_DIR, { recursive: true });
const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1280, height: 900 },
});
const failures: string[] = [];

for (const { url, video } of collectLinks()) {
  if (video) continue;
  const file = archiveFileName(url);
  const dest = `${ARCHIVE_DIR}/${file}`;
  const selected = only.length === 0 || only.some((o) => url.includes(o));
  if (existsSync(dest) && (!refresh || !selected)) {
    manifest[url] = `/archive/${file}`;
    continue;
  }
  if (!selected) continue;

  try {
    if (isPdfUrl(url)) {
      const res = await context.request.get(url, { timeout: 120_000 });
      const type = res.headers()["content-type"] ?? "";
      if (!res.ok() || !type.includes("pdf")) {
        throw new Error(`HTTP ${res.status()} ${type}`);
      }
      writeFileSync(dest, await res.body());
    } else {
      let page = await context.newPage();
      if (!(await load(page, withoutWaybackToolbar(url)).catch(() => false))) {
        // Site is down or blocks headless browsers; use the latest Wayback capture.
        await page.close();
        page = await context.newPage();
        const today = new Date().toISOString().slice(0, 10).replace(/-/g, "");
        const wayback = `https://web.archive.org/web/${today}if_/${originalUrl(url)}`;
        if (!(await load(page, wayback))) {
          throw new Error("blocked, and no usable Wayback capture");
        }
      }
      await page.emulateMedia({ media: "screen" });
      await page.pdf({ path: dest, format: "Letter", printBackground: true });
      await page.close();
    }
    manifest[url] = `/archive/${file}`;
    console.log(`saved  ${file}`);
  } catch (err) {
    failures.push(`${url}: ${(err as Error).message.split("\n")[0]}`);
  }
}

await browser.close();
const sorted = Object.fromEntries(Object.entries(manifest).sort());
writeFileSync(MANIFEST_PATH, `${JSON.stringify(sorted, null, 2)}\n`);

if (failures.length) {
  console.error(`\nCould not archive ${failures.length} link(s):`);
  for (const f of failures) console.error(`  ${f}`);
  process.exitCode = 1;
}
