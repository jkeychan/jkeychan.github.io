// Visits every external link in a real browser (many sites block plain HTTP
// clients) and exits non-zero if any are dead.
import { chromium, type BrowserContext } from "playwright";
import { collectLinks, isPdfUrl } from "./links.ts";

const SOFT_404 =
  /not found|page can.t be found|page doesn.t exist|no longer available|temporarily unavailable/i;
const CONCURRENCY = 6;
const LINK_TIMEOUT_MS = 90_000;

type Result = {
  url: string;
  verdict: "ok" | "dead" | "unverified";
  detail: string;
};

async function check(context: BrowserContext, url: string): Promise<Result> {
  if (isPdfUrl(url)) {
    const res = await context.request.get(url, { timeout: 60_000 });
    const type = res.headers()["content-type"] ?? "";
    const verdict =
      res.ok() && type.includes("pdf")
        ? "ok"
        : res.status() === 404 || res.status() === 410
          ? "dead"
          : "unverified";
    return { url, verdict, detail: `HTTP ${res.status()}, ${type}` };
  }
  const page = await context.newPage();
  try {
    const res = await page.goto(url, {
      waitUntil: "domcontentloaded",
      timeout: 60_000,
    });
    await page.waitForTimeout(2_000);
    const title = await page.title();
    const status = res?.status() ?? 0;
    const detail = `HTTP ${status}, "${title}"`;
    if (status === 404 || status === 410 || SOFT_404.test(title)) {
      return { url, verdict: "dead", detail };
    }
    return { url, verdict: status >= 400 ? "unverified" : "ok", detail };
  } finally {
    await page.close();
  }
}

const browser = await chromium.launch();
const context = await browser.newContext();
const queue = collectLinks().map((l) => l.url);
const results: Result[] = [];

async function worker() {
  for (let url = queue.shift(); url; url = queue.shift()) {
    // Timeouts and connection resets usually mean the site is stalling automated
    // clients, not that the page is gone; only a vanished domain counts as dead.
    let timer: NodeJS.Timeout | undefined;
    const timeout = new Promise<Result>((resolve) => {
      timer = setTimeout(
        () => resolve({ url, verdict: "unverified", detail: "timed out" }),
        LINK_TIMEOUT_MS,
      );
    });
    const result = await Promise.race([
      check(context, url).catch((err): Result => ({
        url,
        verdict: /NAME_NOT_RESOLVED|ENOTFOUND/.test(String(err))
          ? "dead"
          : "unverified",
        detail: String(err).split("\n")[0],
      })),
      timeout,
    ]);
    clearTimeout(timer);
    console.error(`${result.verdict.padEnd(10)} ${url}`);
    results.push(result);
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, worker));
await browser.close();

const dead = results.filter((r) => r.verdict === "dead");
const unverified = results.filter((r) => r.verdict === "unverified");
if (unverified.length) {
  console.log("\nBlocked, timed out, or erroring; check by hand:");
  for (const r of unverified) console.log(`- ${r.url} (${r.detail})`);
}
if (dead.length) {
  console.log("\nDead links:");
  for (const r of dead) console.log(`- ${r.url} (${r.detail})`);
  process.exitCode = 1;
} else {
  console.log(`\nNo dead links (${results.length} checked).`);
}
