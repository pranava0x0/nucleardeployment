// Builds the whole site into out/. No packages to install: node build.mjs
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as m from "./src/model.mjs";
import { allPages, csvFiles, day, downloads, library, origin, shell, siteName } from "./src/pages.mjs";
import { redirects } from "./src/redirects.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "out");
const put = (path, text) => { mkdirSync(dirname(join(out, path)), { recursive: true }); writeFileSync(join(out, path), text); };
rmSync(out, { recursive: true, force: true });

const pages = allPages();
for (const page of pages) put(join(page.path, "index.html"), shell({ root: "", ...page }));

for (const [from, to] of redirects()) {
  const depth = "../".repeat(from.endsWith(".html") ? from.split("/").length - 1 : from.split("/").length);
  const target = `${depth || "./"}${to}`;
  put(from.endsWith(".html") ? from : join(from, "index.html"), `<!doctype html><html lang="en"><meta charset="utf-8"><title>Moved | ${siteName}</title><link rel="canonical" href="${origin}${to}"><meta http-equiv="refresh" content="0;url=${target}"><p>This page has moved. <a href="${target}">Go to the new page</a>.</p></html>\n`);
}
put("404.html", shell({ path: "404", title: "Page not found", description: "This page does not exist.", root: "/nucleardeployment/", body: `<section class="lead small"><h1>That page isn’t here</h1><p>It may have moved when the site was rebuilt. <a href="/nucleardeployment/projects/">Look for a project</a> or <a href="/nucleardeployment/">start from the front</a>.</p></section>` }));

for (const file of ["style.css", "find.js", "favicon.svg", "og.png"]) cpSync(join(here, "src", file), join(out, file));
cpSync(join(here, "src/fonts/archivo.woff2"), join(out, "archivo.woff2"));

/* data downloads */
for (const [name] of [...downloads, ...library]) put(`data/${name}.json`, readFileSync(join(here, "data", `${name}.json`), "utf8"));
const cell = (value) => { const text = value == null ? "" : typeof value === "object" ? JSON.stringify(value) : String(value); return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text; };
const csv = (rows) => { const keys = [...new Set(rows.flatMap(Object.keys))]; return [keys, ...rows.map((row) => keys.map((key) => row[key]))].map((row) => row.map(cell).join(",")).join("\n") + "\n"; };
const flat = { capacity: m.capacity, projects: m.projects, deals: m.deals, events: m.events, dates: m.dates.flatMap((row) => row.targets.map((target) => ({ project: row.project, milestone: row.milestone, ...target }))) };
for (const name of csvFiles) put(`data/${name}.csv`, csv(flat[name]));

/* feed, sitemap, robots, llms.txt */
const xml = (text) => String(text).replace(/[&<>]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[char]);
const stamp = (date) => new Date(`${date.length === 10 ? date : `${date}-01`}T12:00:00Z`).toUTCString();
const dated = m.events.filter((event) => event.date?.length === 10).slice(0, 40);
put("feed.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${siteName}: what changed</title><link>${origin}#latest</link><description>Dated events in U.S. nuclear projects, each with its source.</description><language>en-us</language><lastBuildDate>${stamp(m.newest)}</lastBuildDate>\n${dated.map((event) => `<item><title>${xml(event.text)}</title><link>${xml(event.source)}</link><guid isPermaLink="false">${xml(`${event.date} ${event.company} ${event.text}`)}</guid><pubDate>${stamp(event.date)}</pubDate></item>`).join("\n")}\n</channel></rss>\n`);
put("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((page) => `<url><loc>${origin}${page.path ? `${page.path}/` : ""}</loc><lastmod>${m.newest}</lastmod></url>`).join("\n")}\n</urlset>\n`);
put("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${origin}sitemap.xml\n`);
put("llms.txt", `# ${siteName}\n\n> Promised and built U.S. nuclear power, sorted by proof. Records through ${day(m.newest)}. A tracked set, not a national count.\n\nEach megawatt sits on one rung, the strongest its evidence supports.\n\n${m.rungs.map((rung) => `- ${rung.name}: ${m.rungMW(rung.id).toLocaleString("en-US")} MW. ${rung.line}`).join("\n")}\n\nOf ${m.moved.compared} target dates that can be compared, ${m.moved.later} moved later and ${m.moved.earlier} moved earlier.\n\n## Data\n\n${downloads.map(([name, text]) => `- [${name}.json](${origin}data/${name}.json): ${text}`).join("\n")}\n\n## Pages\n\n${pages.map((page) => `- [${page.title}](${origin}${page.path ? `${page.path}/` : ""})`).join("\n")}\n`);
console.log(`Built ${pages.length} pages from ${m.sourceUrls.length} sources. ${m.totals.promised.toLocaleString("en-US")} MW promised, ${m.totals.underWay.toLocaleString("en-US")} MW under way.`);
