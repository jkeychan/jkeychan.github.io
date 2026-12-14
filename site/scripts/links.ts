import { createHash } from "node:crypto";
import type { APIResponse, BrowserContext } from "playwright";
import { extraLinks, publications } from "../src/app/publications/data.ts";
import { SITE_URL } from "../src/lib/schema.ts";

const SITE_DIR = new URL("..", import.meta.url).pathname;
export const ARCHIVE_DIR = `${SITE_DIR}public/archive`;
export const MANIFEST_PATH = `${SITE_DIR}src/app/publications/archives.json`;
export const LLMS_PATH = `${SITE_DIR}public/llms.txt`;

const OWN_SITE = `${SITE_URL}/`;
const VIDEO_HOSTS = /(^|\.)(youtube\.com|youtu\.be|vimeo\.com)$/;

const WAYBACK = /^https?:\/\/web\.archive\.org\/web\/(\d+)[a-z_]*\/(.+)$/;

/**
 * Every external content link on the site. `url` is the original (the archive
 * key); `href` is where visitors are sent, a Wayback snapshot if the original is gone.
 */
export function collectLinks(): { url: string; href: string; video: boolean }[] {
  return [...publications, ...extraLinks]
    .filter((l) => !l.linkHref.startsWith(OWN_SITE))
    .map((l) => ({
      url: l.linkHref,
      href: l.waybackUrl ?? l.linkHref,
      video: VIDEO_HOSTS.test(new URL(l.linkHref).hostname),
    }));
}

/** Wayback URL rewritten to hide the Wayback toolbar in the snapshot. */
export function withoutWaybackToolbar(url: string): string {
  const m = url.match(WAYBACK);
  return m ? `https://web.archive.org/web/${m[1]}if_/${m[2]}` : url;
}

/** Readable, collision-free file name for a link's archived copy. */
export function archiveFileName(url: string): string {
  const { hostname, pathname } = new URL(url);
  const slug = `${hostname.replace(/^www\./, "")}${pathname}`
    .toLowerCase()
    .replace(/\.pdf$/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
  const hash = createHash("sha1").update(url).digest("hex").slice(0, 6);
  return `${slug}-${hash}.pdf`;
}

export function isPdfUrl(url: string): boolean {
  return new URL(url).pathname.toLowerCase().endsWith(".pdf");
}

/** Fetches a PDF link; `isPdf` is true only for a successful PDF response. */
export async function fetchPdf(
  context: BrowserContext,
  url: string,
  timeout: number,
): Promise<{ res: APIResponse; type: string; isPdf: boolean }> {
  const res = await context.request.get(url, { timeout });
  const type = res.headers()["content-type"] ?? "";
  return { res, type, isPdf: res.ok() && type.includes("pdf") };
}
