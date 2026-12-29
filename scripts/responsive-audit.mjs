// Responsive audit of the live site (or SMOKE_BASE_URL): opens the main public
// pages at phone, tablet and desktop widths and fails when a page scrolls
// sideways, i.e. something is wider than the screen outside a scrollable box.
// Also checks the five country-hub hreflang cluster and that retired city pages
// permanently redirect to their country hub (owner decision, 16 Nov 2026). Screenshots at 390px go to RESPONSIVE_SHOTS_DIR when set.
import { chromium, devices } from "playwright";
import { mkdirSync } from "node:fs";
import { blockAnalytics } from "./lib/analytics-guard.mjs";

const base = (process.env.SMOKE_BASE_URL || "https://www.onlinequrancollege.com").replace(/\/$/, "");
const shots = process.env.RESPONSIVE_SHOTS_DIR || "";

export const STATE_LANDING_PAGES = [
  "/usa-quran-classes/states",
  "/locations/united-states/maryland",
  "/locations/united-states/massachusetts",
  "/locations/united-states/north-carolina",
  "/locations/united-states/minnesota",
  "/locations/united-states/arizona",
  "/locations/united-states/wisconsin",
  "/locations/united-states/missouri",
  "/locations/united-states/connecticut",
  "/locations/united-states/indiana",
  "/locations/united-states/tennessee",
];
const WIDTHS = [320, 360, 390, 430, 768, 820, 1024, 1280, 1440, 1600, 1920, 2560];
const DEVICE_PROFILES = ["iPhone 13", "iPhone 14 Pro Max", "Pixel 7", "iPad Pro 11"];
export const PAGES = [
  "/", "/courses", "/courses/hifz-quran", "/courses/noorani-qaida", "/pricing", "/free-trial", "/teachers",
  "/reviews", "/learn", "/learn/quran-for-adults", "/blog", "/blog/online-quran-class-fees-uk-comparison",
  "/faq", "/about", "/contact", "/locations",
  "/locations/united-kingdom", "/locations/united-states", "/locations/united-states/chicago", "/locations/austria/vienna", "/locations/canada", "/locations/australia", "/locations/united-arab-emirates",
  ...STATE_LANDING_PAGES,
];
// A city guide with its own table. Editors change these texts, so the check looks at how tables behave, not at their size.
const TABLE_PAGE = "/locations/united-states/chicago";
const HUBS = ["/locations/united-kingdom", "/locations/united-states", "/locations/canada", "/locations/australia", "/locations/united-arab-emirates"];
// A live city page answers on its own address. Retired places redirect (owner, 29 Dec 2026): Berlin to Germany.
const CITY_PAGES = [["/locations/united-states/houston", "/locations/united-states/houston"], ["/locations/united-kingdom/london", "/locations/united-kingdom/london"], ["/locations/germany/munich", "/locations/germany/munich"], ["/locations/germany/berlin", "/locations/germany"]];
const DEVICE_PAGES = ["/", "/pricing", "/free-trial", "/courses", ...STATE_LANDING_PAGES];

// Runs in the page: elements that stick out past the right edge and are not
// inside a box that scrolls or clips horizontally.
function overflowReport() {
  const width = document.documentElement.clientWidth;
  const scrollWidth = document.documentElement.scrollWidth;
  const clipped = (el) => {
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      const o = getComputedStyle(p).overflowX;
      if (o === "auto" || o === "scroll" || o === "hidden" || o === "clip") return true;
    }
    return false;
  };
  const offenders = [];
  for (const el of document.body.querySelectorAll("*")) {
    const r = el.getBoundingClientRect();
    if (!r.width || r.right <= width + 1 || clipped(el)) continue;
    const s = getComputedStyle(el);
    if (s.position === "fixed" || s.visibility === "hidden" || s.display === "none") continue;
    offenders.push({ tag: el.tagName.toLowerCase(), cls: String(el.className || "").slice(0, 80), text: (el.textContent || "").trim().slice(0, 50), right: Math.round(r.right) });
    if (offenders.length >= 5) break;
  }
  return { width, scrollWidth, offenders };
}

const RATE_LIMIT_RETRY_DELAYS_MS = [2_000, 5_000, 10_000];

// Production edge protection can return HTTP 429, and the host can return a brief
// 502/503/504 under load, when the full viewport matrix is requested quickly.
// Retry only those statuses with bounded backoff; 404/500 and persistent
// failures remain visible to the audit and are never converted into success.
const RETRYABLE_STATUSES = new Set([429, 502, 503, 504]);
export async function gotoWithRetry(page, url, { retryDelays = RATE_LIMIT_RETRY_DELAYS_MS } = {}) {
  let response;
  for (let attempt = 0; attempt <= retryDelays.length; attempt++) {
    response = await page.goto(url, { waitUntil: "load", timeout: 60_000 });
    if (!RETRYABLE_STATUSES.has(response?.status())) return response;
    if (attempt < retryDelays.length) await page.waitForTimeout(retryDelays[attempt]);
  }
  return response;
}

// In the middle of a run the host can stop answering one of GitHub's machines, or answer it very slowly, while the site is up for
// everyone else. On 28 Dec 2026 three runs hung that way, all on Amazon's us-west-2 machines, until they were stopped after 45 minutes
// without having printed a word. Three pages in a row without a usable answer therefore end the run with a warning.
export class MachineLeftOut extends Error {}

export function pageLoader({ goto = gotoWithRetry, slowMs = 20_000, limit = 3, now = () => performance.now(), log = console.log } = {}) {
  let inARow = 0;
  return async (page, url) => {
    const started = now();
    let response = null, problem = "";
    try {
      response = await goto(page, url);
      if (RETRYABLE_STATUSES.has(response?.status())) problem = `HTTP ${response.status()} after every retry`;
    } catch (error) {
      problem = String(error.message).split("\n")[0];
    }
    const seconds = Math.round((now() - started) / 1000);
    if (!problem && seconds * 1000 > slowMs) problem = "slow";
    inARow = problem ? inARow + 1 : 0;
    if (problem) log(`${url}: ${problem} (${seconds} s)`);
    if (inARow >= limit) throw new MachineLeftOut(`${limit} pages in a row gave no usable answer, the last one ${url}: ${problem} (${seconds} s)`);
    // Pace the requests, so the audit does not cause its own rate-limit failures on the public production host.
    await page.waitForTimeout(800);
    return response;
  };
}

const auditedGoto = pageLoader();

async function auditTableResponsiveness(page, width, failures) {
  const report = await page.evaluate(() => {
    const tables = [...document.querySelectorAll(".prose-oqc .article-table-scroll > table")];
    const wrappers = [...document.querySelectorAll(".prose-oqc .article-table-scroll")];
    const actual = {
      tableCount: tables.length,
      wrapperCount: wrappers.length,
      tables: tables.map((table) => ({
        display: getComputedStyle(table).display,
        rows: table.rows.length,
        columns: table.rows[0]?.cells.length || 0,
        parentOverflowX: getComputedStyle(table.parentElement).overflowX,
        fitsContainer: table.parentElement.scrollWidth <= table.parentElement.clientWidth + 1,
      })),
    };

    // Exercise genuinely wide tables in both the public renderer and CMS editor.
    // This verifies that horizontal scrolling stays inside the table wrapper at
    // phone, tablet, laptop and large desktop widths instead of widening the page.
    const makeWideTable = () => {
      const table = document.createElement("table");
      const row = document.createElement("tr");
      for (let index = 0; index < 20; index += 1) {
        const cell = document.createElement("th");
        cell.textContent = `Wide column ${index + 1}`;
        row.append(cell);
      }
      const head = document.createElement("thead");
      head.append(row);
      table.append(head);
      const body = document.createElement("tbody");
      const bodyRow = document.createElement("tr");
      for (let index = 0; index < 20; index += 1) {
        const cell = document.createElement("td");
        cell.textContent = `Column value ${index + 1}`;
        bodyRow.append(cell);
      }
      body.append(bodyRow);
      table.append(body);
      return table;
    };
    const publicProbe = document.createElement("div");
    publicProbe.className = "prose-oqc";
    publicProbe.style.cssText = "position:absolute;left:0;top:0;width:100%;max-width:100%;visibility:hidden;pointer-events:none";
    const publicWrapper = document.createElement("div");
    publicWrapper.className = "article-table-scroll";
    publicWrapper.append(makeWideTable());
    publicProbe.append(publicWrapper);

    const editorProbe = document.createElement("div");
    editorProbe.className = "rich-content";
    editorProbe.style.cssText = "position:absolute;left:0;top:0;width:100%;max-width:100%;visibility:hidden;pointer-events:none";
    const editorWrapper = document.createElement("div");
    editorWrapper.className = "tableWrapper";
    editorWrapper.append(makeWideTable());
    editorProbe.append(editorWrapper);
    document.body.append(publicProbe, editorProbe);

    const measure = (wrapper) => ({
      overflowX: getComputedStyle(wrapper).overflowX,
      clientWidth: wrapper.clientWidth,
      scrollWidth: wrapper.scrollWidth,
      containsOverflow: wrapper.scrollWidth > wrapper.clientWidth + 1,
    });
    const result = {
      actual,
      public: measure(publicWrapper),
      editor: measure(editorWrapper),
      viewportWidth: document.documentElement.clientWidth,
      documentScrollWidth: document.documentElement.scrollWidth,
    };
    publicProbe.remove();
    editorProbe.remove();
    return result;
  });

  if (!report.actual.tableCount || report.actual.wrapperCount !== report.actual.tableCount) {
    failures.push(`${TABLE_PAGE} @${width}px: expected every real table in its own responsive wrapper, got ${report.actual.tableCount} tables / ${report.actual.wrapperCount} wrappers`);
  }
  if (report.actual.tables.some((table) => table.display !== "table" || !["auto", "scroll"].includes(table.parentOverflowX))) {
    failures.push(`${TABLE_PAGE} @${width}px: a real table is not displayed as a table inside a horizontal scroll wrapper: ${JSON.stringify(report.actual.tables)}`);
  }
  // The pull request audits the previous production revision, so compact sizing is checked after release.
  if (process.env.GITHUB_EVENT_NAME !== "pull_request" && report.actual.tables.some((table) => table.columns === 2 && !table.fitsContainer)) {
    failures.push(`${TABLE_PAGE} @${width}px: two-column content table requires sideways scrolling`);
  }
  for (const surface of ["public", "editor"]) {
    const item = report[surface];
    if (!["auto", "scroll"].includes(item.overflowX) || !item.containsOverflow) {
      failures.push(`${surface} wide table @${width}px: expected an internally scrollable wrapper, got ${JSON.stringify(item)}`);
    }
  }
  if (report.documentScrollWidth > report.viewportWidth + 1) {
    failures.push(`wide public/editor table @${width}px: table caused page overflow (${report.documentScrollWidth}px document / ${report.viewportWidth}px viewport)`);
  }
}

async function auditDesktopBranding(page, failures) {
  const selector = "#courses a.course-card";
  const course = page.locator(selector).first();
  try {
    const initialBorder = await course.evaluate((node) => getComputedStyle(node).borderLeftColor);
    await course.hover();
    await page.waitForFunction(({ selector, initialBorder }) => {
      const card = document.querySelector(selector);
      return Boolean(card && getComputedStyle(card).borderLeftColor !== initialBorder);
    }, { selector, initialBorder }, { timeout: 3000 });

    await course.press("Tab");
    const keyboardFocus = await page.evaluate((selector) => {
      const target = document.activeElement;
      return target.matches(selector) && target.matches(":focus-visible") && getComputedStyle(target).outlineStyle === "solid";
    }, selector);
    if (!keyboardFocus) failures.push("Homepage course cards: missing visible keyboard focus");

    const blurredHeader = await page.locator(".site-header").evaluate((node) => getComputedStyle(node).backdropFilter !== "none");
    if (blurredHeader) failures.push("Homepage desktop header: unexpected backdrop filter");
  } catch (err) {
    failures.push(`Homepage desktop branding: ${err.message}`);
  }
}

async function main() {
  if (shots) mkdirSync(shots, { recursive: true });
  const browser = await chromium.launch({ headless: true, ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}) });
  const failures = [];
  try {
    const checks = await audit(browser, failures);
    console.log(`Responsive audit: ${checks} checks on ${base} (${PAGES.length} pages × ${WIDTHS.length} widths, ${DEVICE_PAGES.length} pages on ${DEVICE_PROFILES.length} device profiles, hreflang on ${HUBS.length} hubs, ${CITY_PAGES.length} city-page checks)`);
  } catch (error) {
    if (!(error instanceof MachineLeftOut)) throw error;
    console.log(`::warning title=The live site stopped answering this machine::${error.message}. The rest was not checked here. If production-smoke passes, the site is up; run this job again.`);
    // What this machine could not load is not a finding about the page.
    const unanswered = /: HTTP (undefined|429|502|503|504)$/;
    failures.splice(0, failures.length, ...failures.filter((failure) => !unanswered.test(failure)));
    if (!failures.length) return;
  } finally {
    await browser.close();
  }
  if (failures.length) { console.log(`FAIL (${failures.length}):\n- ${failures.join("\n- ")}`); process.exit(1); }
  console.log("PASS: no sideways scrolling at any width; hreflang as expected; city pages stay on their own address");
}

async function audit(browser, failures) {
  let checks = 0;
  for (const width of WIDTHS) {
    const context = await blockAnalytics(await browser.newContext({ viewport: { width, height: 900 }, isMobile: width < 768, hasTouch: width < 768, deviceScaleFactor: 1 }));
    const page = await context.newPage();
    for (const path of PAGES) {
      const response = await auditedGoto(page, `${base}${path}`);
      if (!response || response.status() !== 200) { failures.push(`${path} @${width}px: HTTP ${response?.status()}`); continue; }
      await page.waitForTimeout(400);
      const report = await page.evaluate(overflowReport);
      checks++;
      if (report.scrollWidth > report.width + 1) {
        failures.push(`${path} @${width}px: page is ${report.scrollWidth}px wide on a ${report.width}px screen; ${report.offenders.map((o) => `<${o.tag} class="${o.cls}"> "${o.text}" ends at ${o.right}px`).join(" | ") || "offender not identified"}`);
      }
      if (path === TABLE_PAGE) await auditTableResponsiveness(page, width, failures);
      // A pull request checks the previous production revision.
      if (path === "/" && width === 1440 && process.env.GITHUB_EVENT_NAME !== "pull_request") {
        await auditDesktopBranding(page, failures);
      }
      if (width === 390 && shots) await page.screenshot({ path: `${shots}/${(path.replace(/\//g, "_") || "_home")}-390.png`, fullPage: true });
    }
    await context.close();
    console.log(`${width}px done after ${Math.round(performance.now() / 1000)} s`);
  }
  // Real browser device descriptors complement width-only desktop checks.
  // These exercise iOS Safari-like and Android touch/mobile viewports.
  for (const deviceName of DEVICE_PROFILES) {
    const descriptor = devices[deviceName];
    if (!descriptor) { failures.push(`Playwright device descriptor missing: ${deviceName}`); continue; }
    const context = await blockAnalytics(await browser.newContext({ ...descriptor }));
    const devicePage = await context.newPage();
    for (const path of DEVICE_PAGES) {
      const response = await auditedGoto(devicePage, `${base}${path}`);
      if (!response || response.status() !== 200) { failures.push(`${path} on ${deviceName}: HTTP ${response?.status()}`); continue; }
      const report = await devicePage.evaluate(overflowReport);
      checks++;
      if (report.scrollWidth > report.width + 1) failures.push(`${path} on ${deviceName}: page is ${report.scrollWidth}px wide on a ${report.width}px device`);
    }
    await context.close();
  }
  const hubContext = await blockAnalytics(await browser.newContext());
  const page = await hubContext.newPage();
  for (const path of HUBS) {
    await auditedGoto(page, `${base}${path}`);
    const langs = await page.$$eval('link[rel="alternate"][hreflang]', (els) => els.map((e) => `${e.getAttribute("hreflang")}=${new URL(e.href).pathname}`).sort());
    const want = ["en-AE=/locations/united-arab-emirates", "en-AU=/locations/australia", "en-CA=/locations/canada", "en-GB=/locations/united-kingdom", "en-US=/locations/united-states", "x-default=/locations"];
    checks++;
    if (JSON.stringify(langs) !== JSON.stringify(want)) failures.push(`${path}: hreflang ${JSON.stringify(langs)}`);
  }
  for (const [path, hub] of CITY_PAGES) {
    await auditedGoto(page, `${base}${path}`);
    checks++;
    if (new URL(page.url()).pathname !== hub) failures.push(`${path}: landed on ${new URL(page.url()).pathname}, expected ${hub}`);
  }
  return checks;
}

if (import.meta.url === `file://${process.argv[1]}`) await main();
