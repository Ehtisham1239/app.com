import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { mkdtempSync, readFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { crawl, writeOutputs, parseRobots, analyseHtml, extractLinks } from "../scripts/site-crawl.mjs";
import { parseCsv, summarise, toMarkdown } from "../scripts/sf-crawl-summary.mjs";

const page = (title, body, head = "") => `<!doctype html><html><head><title>${title}</title>${head}</head><body>${body}</body></html>`;

function startServer() {
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, "http://x");
    const send = (status, type, body, extra = {}) => { res.writeHead(status, { "content-type": type, ...extra }); res.end(body); };
    switch (url.pathname) {
      case "/robots.txt": return send(200, "text/plain", "User-agent: *\nDisallow: /private\nSitemap: /sitemap.xml\n");
      case "/sitemap.xml": return send(200, "application/xml", `<urlset><url><loc>http://${req.headers.host}/</loc></url><url><loc>http://${req.headers.host}/orphan</loc></url><url><loc>http://${req.headers.host}/noindex</loc></url></urlset>`);
      case "/": return send(200, "text/html", page("Home", `<h1>Home</h1><a href="/a">a</a> <a href="/gone">gone</a> <a href="/redir">redir</a> <a href="/boom">boom</a> <a href="/private">p</a> <a href="/dup1">d1</a> <a href="/dup2">d2</a> <a href="/noindex">n</a> <a href="https://elsewhere.test/x">ext</a> <a href="/a#frag">frag</a>`, '<meta name="description" content="Home page">'));
      case "/a": return send(200, "text/html", page("A page", "<h1>A</h1><h1>Two</h1><img src=x.png><img src=y.png alt=''>", '<link rel="canonical" href="/a">'));
      case "/redir": return send(301, "text/html", "", { location: "/a" });
      case "/boom": return send(500, "text/html", page("Boom", "<h1>Boom</h1>"));
      case "/dup1": case "/dup2": return send(200, "text/html", page("Same title", "<h1>D</h1>", '<meta name="description" content="d">'));
      case "/noindex": return send(200, "text/html", page("", "<p>No h1</p>", '<meta name="robots" content="noindex">'));
      case "/orphan": return send(200, "text/html", page("Orphan", "<h1>O</h1>"));
      case "/private": return send(200, "text/html", page("Private", "<h1>P</h1>"));
      default: return send(404, "text/html", page("Not found", "<h1>404</h1>"));
    }
  });
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve(server)));
}

test("crawler finds status codes, redirects, indexability, orphans and writes CSVs", async () => {
  const server = await startServer();
  try {
    const origin = `http://127.0.0.1:${server.address().port}`;
    const result = await crawl({ origin, concurrency: 3 });
    const byPath = Object.fromEntries(result.rows.map((r) => [new URL(r.url).pathname, r]));
    assert.equal(byPath["/"].status, 200);
    assert.equal(byPath["/gone"].status, 404);
    assert.equal(byPath["/boom"].status, 500);
    assert.equal(byPath["/redir"].status, 301);
    assert.equal(byPath["/redir"].redirect, `${origin}/a`);
    assert.equal(byPath["/private"].statusText, "Blocked by robots.txt");
    assert.equal(byPath["/noindex"].indexStatus, "noindex");
    assert.equal(byPath["/orphan"].inlinks, 0);
    assert.equal(byPath["/orphan"].inSitemap, true);
    assert.equal(byPath["/a"].h1Count, 2);
    assert.equal(byPath["/a"].imagesMissingAlt, 1);
    assert.equal(byPath["/a"].inlinks, 2, "home link plus redirect source, fragment ignored");
    assert.ok(!result.rows.some((r) => r.url.includes("elsewhere.test")), "external hosts are not crawled");

    const dir = mkdtempSync(join(tmpdir(), "crawl-"));
    writeOutputs(dir, result, { origin });
    for (const f of ["internal_all.csv", "response_codes_client_error_4xx.csv", "response_codes_server_error_5xx.csv", "page_titles_duplicate.csv", "broken_links_sources.csv", "crawl_meta.json"]) assert.ok(existsSync(join(dir, f)), f);
    const summary = summarise(parseCsv(readFileSync(join(dir, "internal_all.csv"), "utf8")));
    assert.equal(summary.serverErrors.length, 1);
    assert.equal(summary.clientErrors.length, 1);
    assert.equal(summary.blocked.length, 1);
    assert.equal(summary.orphans.length, 1);
    assert.equal(summary.duplicateTitles.length, 2);
    assert.equal(summary.missingH1.length, 0, "every indexable page has an h1; the noindex page is excluded");
    assert.ok(summary.sitemapProblems.some((r) => r.Address.endsWith("/noindex")));
    const md = toMarkdown(summary, { site: origin });
    assert.match(md, /\| Sitemap pages with no internal links \(orphans\) \| 1 \|/);
    assert.match(md, /\| Blocked by robots\.txt \| 1 \|/);
    assert.match(md, /\| Indexable pages with duplicate titles \| 2 \|/);
    const broken = readFileSync(join(dir, "broken_links_sources.csv"), "utf8");
    assert.match(broken, /\/gone/);
    assert.doesNotMatch(broken, /\/private/);
  } finally { server.close(); }
});

test("robots, html analysis and link extraction helpers", () => {
  const r = parseRobots("User-agent: *\nDisallow: /staff\nAllow: /staff/public\nUser-agent: Other\nDisallow: /\n");
  assert.equal(r.allowed("/staff/x"), false);
  assert.equal(r.allowed("/staff/public"), true);
  assert.equal(r.allowed("/blog"), true);
  const a = analyseHtml(page("T &amp; U", "<h1>Hi <b>there</b></h1><p>one two three</p>", '<meta name="description" content="D"><meta name="robots" content="noindex,follow">'));
  assert.equal(a.title, "T & U");
  assert.equal(a.h1, "Hi there");
  assert.equal(a.robots, "noindex,follow");
  assert.deepEqual(extractLinks('<a href="/x">1</a><a href=\'mailto:a@b.c\'>2</a><a href="/x#y">3</a>', "https://s.test/p"), ["https://s.test/x"]);
});

test("workflow is pinned, least-privilege and read-only", () => {
  const yml = readFileSync(new URL("../.github/workflows/oqc-site-crawl.yml", import.meta.url), "utf8");
  assert.match(yml, /permissions:\s*\n\s*contents: read/);
  assert.doesNotMatch(yml, /uses: [^\n]+@(v\d|main|master)\b/);
  assert.match(yml, /schedule:/);
  assert.match(yml, /node scripts\/site-crawl\.mjs/);
});

test("crawler retries 429 and recovers", async () => {
  process.env.SITE_CRAWL_RETRY_MS = "5";
  const { crawl: freshCrawl } = await import(`../scripts/site-crawl.mjs?retry=${Date.now()}`);
  let hits = 0;
  const server = http.createServer((req, res) => {
    if (req.url === "/robots.txt" || req.url === "/sitemap.xml") { res.writeHead(404); return res.end(); }
    hits += 1;
    if (hits <= 2) { res.writeHead(429, { "content-type": "text/html" }); return res.end("slow down"); }
    res.writeHead(200, { "content-type": "text/html" });
    res.end(page("Home", "<h1>Home</h1>"));
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  try {
    const result = await freshCrawl({ origin: `http://127.0.0.1:${server.address().port}`, concurrency: 1 });
    const home = result.rows.find((r) => new URL(r.url).pathname === "/");
    assert.equal(home.status, 200);
    assert.equal(hits, 3, "two 429s then success");
  } finally { server.close(); delete process.env.SITE_CRAWL_RETRY_MS; }
});

test("links to other websites: share buttons skipped, refusals kept apart from broken links, two per website at a time", async () => {
  const { checkExternal, classifyExternal, externalSkip } = await import("../scripts/site-crawl.mjs");
  assert.equal(externalSkip("https://wa.me/?text=hi"), "share link");
  assert.equal(externalSkip("https://www.facebook.com/sharer/sharer.php?u=x"), "share link");
  assert.equal(externalSkip("https://www.linkedin.com/sharing/share-offsite/?url=x"), "share link");
  assert.equal(externalSkip("https://www.facebook.com/onlinequrancollege"), "", "a profile page is checked");
  assert.equal(externalSkip("https://quran.com/67/1"), "");
  assert.equal(classifyExternal(200), "ok");
  assert.equal(classifyExternal(301), "ok");
  assert.equal(classifyExternal(403), "refused");
  assert.equal(classifyExternal(999), "refused");
  assert.equal(classifyExternal(404), "broken");
  assert.equal(classifyExternal(410), "broken");
  assert.equal(classifyExternal(500), "server error");
  assert.equal(classifyExternal(502), "server error");
  assert.equal(classifyExternal(0), "no answer");

  let active = 0;
  let most = 0;
  const perHost = new Map();
  let mostPerHost = 0;
  const fetcher = async (url) => {
    const host = new URL(url).host;
    active += 1; most = Math.max(most, active);
    perHost.set(host, (perHost.get(host) || 0) + 1); mostPerHost = Math.max(mostPerHost, perHost.get(host));
    await new Promise((r) => setTimeout(r, 5));
    active -= 1; perHost.set(host, perHost.get(host) - 1);
    if (url.endsWith("/gone")) return new Response("", { status: 404 });
    if (url.endsWith("/bot")) return new Response("", { status: 403 });
    if (url.endsWith("/down")) throw new TypeError("fetch failed");
    return new Response("ok", { status: 200 });
  };
  const urls = [...Array.from({ length: 6 }, (_, i) => `https://a.test/${i}`), ...Array.from({ length: 6 }, (_, i) => `https://b.test/${i}`), "https://c.test/gone", "https://c.test/bot", "https://d.test/down", "https://wa.me/?text=x"];
  const results = await checkExternal(urls, { concurrency: 4, fetcher });
  assert.equal(results.size, 15, "the share link is not asked for");
  assert.ok(most <= 4, `at most 4 at a time, saw ${most}`);
  assert.ok(mostPerHost <= 2, `at most 2 per website, saw ${mostPerHost}`);
  assert.equal(results.get("https://c.test/gone").result, "broken");
  assert.equal(results.get("https://c.test/bot").result, "refused");
  assert.equal(results.get("https://d.test/down").result, "no answer");
  assert.equal(results.get("https://d.test/down").status, 0);
  assert.equal(results.get("https://a.test/0").result, "ok");
});

test("the crawl reports a broken link to another website with the page that links to it", async () => {
  const { summariseExternal, externalMarkdown } = await import("../scripts/sf-crawl-summary.mjs");
  const gone = http.createServer((req, res) => {
    if (req.url === "/moved-away") { res.writeHead(301, { location: "/" }); return res.end(); }
    res.writeHead(req.url === "/gone" ? 404 : 200, { "content-type": "text/html" }); res.end("x");
  });
  await new Promise((r) => gone.listen(0, "127.0.0.1", r));
  const site = http.createServer((req, res) => {
    const other = `http://localhost:${gone.address().port}`;
    if (req.url === "/robots.txt") { res.writeHead(404); return res.end(); }
    if (req.url === "/sitemap.xml") { res.writeHead(200, { "content-type": "application/xml" }); return res.end(`<urlset><url><loc>http://${req.headers.host}/</loc></url></urlset>`); }
    res.writeHead(200, { "content-type": "text/html" });
    res.end(page("Home", `<h1>Home</h1><a href="${other}/gone">old source</a> <a href="${other}/fine">source</a> <a href="${other}/moved-away">moved</a> <a href="https://wa.me/?text=hi">share</a>`));
  });
  await new Promise((r) => site.listen(0, "127.0.0.1", r));
  try {
    const origin = `http://127.0.0.1:${site.address().port}`;
    const result = await crawl({ origin, concurrency: 2, external: true });
    const byTarget = Object.fromEntries(result.externalRows.map((r) => [new URL(r.target).pathname + new URL(r.target).search, r]));
    assert.equal(byTarget["/gone"].result, "broken");
    assert.equal(byTarget["/gone"].status, 404);
    assert.deepEqual(byTarget["/gone"].sources, [`${origin}/`]);
    assert.equal(byTarget["/fine"].result, "ok");
    assert.equal(byTarget["/?text=hi"].skipped, "share link");
    const dir = mkdtempSync(join(tmpdir(), "crawl-ext-"));
    writeOutputs(dir, result, { origin });
    const broken = readFileSync(join(dir, "broken_external_links_sources.csv"), "utf8");
    assert.match(broken, /\/gone/);
    assert.doesNotMatch(broken, /\/fine/);
    assert.match(broken, /\/moved-away/, "a link that now lands on the home page is reported with the broken ones");
    const e = summariseExternal(parseCsv(readFileSync(join(dir, "external_links.csv"), "utf8")));
    assert.equal(e.broken.length, 1);
    assert.equal(e.home.length, 1);
    assert.equal(e.checked, 3, "the share button is listed but not counted as checked");
    assert.match(externalMarkdown(e), /\| Gone \(4xx\) \| 1 \|/);
    assert.match(externalMarkdown(e), /\| Now land on their site's home page \| 1 \|/);
    const plain = await crawl({ origin, concurrency: 2 });
    assert.deepEqual(plain.externalRows, [], "without --check-external nothing outside the site is asked");
  } finally { site.close(); gone.close(); }
});

test("a link that lands on its site's home page is told apart from an ordinary redirect", async () => {
  const { landsOnHomePage } = await import("../scripts/site-crawl.mjs");
  assert.equal(landsOnHomePage("https://a.test/old/page", "https://a.test/"), true);
  assert.equal(landsOnHomePage("https://a.test/old/page", "https://www.a.test"), true);
  assert.equal(landsOnHomePage("https://a.test/", "https://www.a.test/"), false, "the home page moving host is fine");
  assert.equal(landsOnHomePage("https://quran.com/67/1", "https://quran.com/al-mulk/1"), false);
  assert.equal(landsOnHomePage("https://a.test/x", "https://a.test/?lang=en"), false);
  assert.equal(landsOnHomePage("https://a.test/x", ""), false);
});
