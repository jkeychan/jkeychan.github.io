// Generates public/llms.txt from the publication data so the two can't drift.
import { readFileSync, writeFileSync } from "node:fs";
import { extraLinks, publications } from "../src/app/publications/data.ts";
import { SITE_URL } from "../src/lib/schema.ts";
import { LLMS_SECTIONS } from "../src/types.ts";
import { LLMS_PATH, MANIFEST_PATH } from "./links.ts";

const archives: Record<string, string> = JSON.parse(
  readFileSync(MANIFEST_PATH, "utf8"),
);

const header = `# Jeff Bollinger

> Cybersecurity author, international speaker, and security operations leader. Co-author of *Crafting the Infosec Playbook* (O'Reilly Media). Writing and speaking on threat detection, incident response, detection engineering, security architecture, and building high-performing security teams.

- Personal site: ${SITE_URL}/
- Sitemap: ${SITE_URL}/sitemap.xml
- Focus areas: Threat Detection, Incident Response, Detection Engineering, Security Architecture, Security Operations, Executive Leadership

## Site

- [Home](${SITE_URL}/) — biography, recent highlights, and overview of work
- [Publications](${SITE_URL}/publications/) — full list of books, articles, talks, podcasts, interviews, and press
- [Resume / CV](${SITE_URL}/resume/) — career history and credentials
`;

const links = [...publications, ...extraLinks];
const sections = LLMS_SECTIONS.map((section) => {
  const items = links
    .filter((l) => l.llms?.section === section)
    .map(({ title, linkHref, waybackUrl, llms }) => {
      const archive = archives[linkHref];
      return [
        `- [${llms?.title ?? title}](${waybackUrl ?? linkHref})`,
        llms?.summary && ` — ${llms.summary}`,
        archive && ` ([archived copy](${SITE_URL}${archive}))`,
      ]
        .filter(Boolean)
        .join("");
    });
  return `## ${section}\n\n${items.join("\n")}\n`;
});

writeFileSync(LLMS_PATH, [header, ...sections].join("\n"));
