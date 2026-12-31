// Summarises internal_all.csv from scripts/site-crawl.mjs (free crawler) or a Screaming Frog
// SEO Spider headless export into a Markdown report for the GitHub job summary.
// Usage: node scripts/sf-crawl-summary.mjs <export-folder> [--fail-on-5xx] [--fail-on-broken-external]
//   writes <export-folder>/summary.md and appends it to $GITHUB_STEP_SUMMARY when set. When the folder has
//   external_links.csv (site-crawl.mjs --check-external) the report also lists broken links to other websites.
// Read-only: it never touches the site. Exit 1 only with --fail-on-5xx and a 5xx URL, or --fail-on-broken-external
// and a broken link to another website.
import { existsSync, readFileSync, writeFileSync, appendFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { landsOnHomePage } from "./site-crawl.mjs";

export function parseCsv(text) {
  const src = text.replace(/^﻿/, "");
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < src.length; i += 1) {
    const ch = src[i];
    if (quoted) {
      if (ch === '"' && src[i + 1] === '"') { field += '"'; i += 1; }
      else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") { row.push(field); field = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && src[i + 1] === "\n") i += 1;
      row.push(field); field = "";
      if (row.length > 1 || row[0] !== "") rows.push(row);
      row = [];
    } else field += ch;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  if (!rows.length) return [];
  const [header, ...body] = rows;
  return body.map((r) => Object.fromEntries(header.map((h, i) => [h, r[i] ?? ""])));
}

const num = (v) => Number.parseFloat(v) || 0;
const isHtml = (r) => /text\/html/i.test(r["Content Type"] || "");

function duplicates(pages) {
  const groups = new Map();
  for (const r of pages) {
    const key = (r["Title 1"] || "").trim().toLowerCase();
    if (key) groups.set(key, [...(groups.get(key) || []), r]);
  }
  return [...groups.values()].filter((g) => g.length > 1).flat();
}

export function summarise(rows) {
  const html = rows.filter(isHtml);
  const ok = html.filter((r) => num(r["Status Code"]) === 200);
  const indexable = ok.filter((r) => (r.Indexability || "").toLowerCase() === "indexable");
  const byClass = (lo, hi) => rows.filter((r) => num(r["Status Code"]) >= lo && num(r["Status Code"]) < hi);
  const blank = (col) => indexable.filter((r) => !(r[col] || "").trim());
  return {
    total: rows.length,
    htmlPages: html.length,
    indexable: indexable.length,
    nonIndexable: ok.length - indexable.length,
    redirects: byClass(300, 400),
    clientErrors: byClass(400, 500),
    serverErrors: byClass(500, 600),
    blocked: rows.filter((r) => num(r["Status Code"]) === 0 && /robots/i.test(r.Status || "")),
    noResponse: rows.filter((r) => num(r["Status Code"]) === 0 && !/robots/i.test(r.Status || "")),
    duplicateTitles: duplicates(indexable),
    sitemapProblems: rows.filter((r) => r["In Sitemap"] === "Yes" && !(num(r["Status Code"]) === 200 && (r.Indexability || "").toLowerCase() === "indexable")),
    orphans: rows.filter((r) => r["In Sitemap"] === "Yes" && num(r.Inlinks) === 0 && !/^https?:\/\/[^/]+\/?$/.test(r.Address)),
    missingTitle: blank("Title 1"),
    missingMeta: blank("Meta Description 1"),
    missingH1: blank("H1-1"),
    slow: indexable.filter((r) => num(r["Response Time"]) > 2),
  };
}

/** Links to other websites (external_links.csv, written by site-crawl.mjs --check-external). */
export function summariseExternal(rows) {
  const by = (result) => rows.filter((r) => r.Result === result);
  const moved = by("ok").filter((r) => (r["Final URL"] || "").trim());
  return { total: rows.length, checked: rows.filter((r) => r.Result !== "share link").length, ok: by("ok"), broken: by("broken"), serverError: by("server error"), noAnswer: by("no answer"), refused: by("refused"), moved, home: moved.filter((r) => landsOnHomePage(r.Target, r["Final URL"])) };
}

export function externalMarkdown(e, max = 30) {
  const rows = (list) => list.slice(0, max).map((r) => `- ${r.Target} (${r["Status Code"] || "no answer"}, linked from ${r["Pages linking"]} page${r["Pages linking"] === "1" ? "" : "s"}, e.g. ${r["First page linking"]})`).join("\n") + (list.length > max ? `\n- … and ${list.length - max} more (see CSV artifact)` : "");
  const parts = ["### Links to other websites", "| Check | Links |", "| --- | ---: |", `| Checked | ${e.checked} |`, `| Answered | ${e.ok.length} |`, `| Gone (4xx) | ${e.broken.length} |`, `| Now land on their site's home page | ${e.home.length} |`, `| Server error (5xx, their site is down) | ${e.serverError.length} |`, `| No answer from this machine (check by hand) | ${e.noAnswer.length} |`, `| Refused an automatic visitor (check by hand) | ${e.refused.length} |`, `| Answered from another address | ${e.moved.length} |`, ""];
  if (e.broken.length) parts.push("#### Gone", rows(e.broken), "");
  if (e.home.length) parts.push("#### Now land on their site's home page", rows(e.home), "");
  if (e.serverError.length) parts.push("#### Server error", rows(e.serverError), "");
  if (e.noAnswer.length) parts.push("#### No answer from this machine", rows(e.noAnswer, 15), "");
  if (e.refused.length) parts.push("#### Refused an automatic visitor", rows(e.refused, 15), "");
  return parts.join("\n");
}

const list = (rows, max = 15) => rows.slice(0, max)
  .map((r) => `- ${r.Address}${r.Inlinks ? ` (${r.Inlinks} inlinks)` : ""}`).join("\n")
  + (rows.length > max ? `\n- … and ${rows.length - max} more (see CSV artifact)` : "");

export function toMarkdown(s, meta = {}) {
  const line = (label, rows) => `| ${label} | ${rows.length} |`;
  const parts = [
    `## Site crawl${meta.site ? `: ${meta.site}` : ""}`,
    meta.note ? `> ${meta.note}\n` : "",
    "| Check | URLs |", "| --- | ---: |",
    `| Crawled URLs | ${s.total} |`, `| HTML pages | ${s.htmlPages} |`,
    `| Indexable HTML 200 | ${s.indexable} |`, `| Non-indexable HTML 200 | ${s.nonIndexable} |`,
    line("3xx redirects", s.redirects), line("4xx client errors", s.clientErrors),
    line("5xx server errors", s.serverErrors), line("No response", s.noResponse),
    line("Blocked by robots.txt", s.blocked),
    line("Sitemap URLs that are not indexable 200", s.sitemapProblems),
    line("Sitemap pages with no internal links (orphans)", s.orphans),
    line("Indexable pages with duplicate titles", s.duplicateTitles),
    line("Indexable pages missing title", s.missingTitle),
    line("Indexable pages missing meta description", s.missingMeta),
    line("Indexable pages missing H1", s.missingH1),
    line("Indexable pages slower than 2 s", s.slow), "",
  ];
  for (const [title, rows] of [["5xx server errors", s.serverErrors], ["4xx client errors", s.clientErrors], ["No response", s.noResponse], ["Sitemap URLs that are not indexable 200", s.sitemapProblems], ["Orphan pages", s.orphans], ["Duplicate titles", s.duplicateTitles], ["Missing title", s.missingTitle], ["Missing H1", s.missingH1]]) {
    if (rows.length) parts.push(`### ${title}`, list(rows), "");
  }
  return parts.join("\n");
}

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) {
  const dir = process.argv[2];
  if (!dir) { console.error("Usage: node scripts/sf-crawl-summary.mjs <export-folder> [--fail-on-5xx]"); process.exit(2); }
  const file = join(dir, "internal_all.csv");
  if (!existsSync(file)) { console.error(`BLOCKED: ${file} not found; the crawl exported nothing.`); process.exit(2); }
  const summary = summarise(parseCsv(readFileSync(file, "utf8")));
  if (!summary.total) { console.error("FAIL: internal_all.csv has no rows."); process.exit(2); }
  const externalFile = join(dir, "external_links.csv");
  const external = existsSync(externalFile) ? summariseExternal(parseCsv(readFileSync(externalFile, "utf8"))) : null;
  const md = toMarkdown(summary, { site: process.env.SF_SITE, note: process.env.SF_NOTE }) + (external ? `\n${externalMarkdown(external)}` : "");
  writeFileSync(join(dir, "summary.md"), md);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${md}\n`);
  console.log(md);
  if (process.argv.includes("--fail-on-5xx") && summary.serverErrors.length) process.exit(1);
  if (process.argv.includes("--fail-on-broken-external") && (external?.broken.length || external?.home.length)) process.exit(1);
}
