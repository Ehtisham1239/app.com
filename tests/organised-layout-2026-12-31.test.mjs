// The owner asked on 31 Dec 2026 for the header, the footer and the articles to be put in order. These checks keep:
// one kind of link per footer column in rows that line up, one breadcrumb above every page heading, no trial link
// twice in the header, and no empty paragraphs or headings from the editor in the page.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { splitCompanyLinks } from "../src/lib/footer-groups.js";
import { cleanHtml } from "../src/lib/sanitize.js";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("company links are sorted into College, Learn and Countries, with the page of all countries last", () => {
  const links = ["/about", "/locations", "/locations/united-states", "/glossary", "/ramadan-2027/australia", "/careers", "/learn", "/locations/canada", "/surahs", "/quran-study", "/at-a-glance", "/learning-x"]
    .map((href) => ({ label: href, href }));
  const { college, learn, countries } = splitCompanyLinks(links);
  assert.deepEqual(countries.map((l) => l.href), ["/locations/united-states", "/locations/canada", "/locations"]);
  assert.deepEqual(learn.map((l) => l.href), ["/glossary", "/ramadan-2027/australia", "/learn", "/surahs", "/quran-study"]);
  assert.deepEqual(college.map((l) => l.href), ["/about", "/careers", "/at-a-glance", "/learning-x"]);
});

test("the footer has seven link groups in a grid whose rows line up", () => {
  const footer = read("src/components/site/footer.jsx");
  const titles = [...footer.matchAll(/<FooterColumn title="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(titles, ["Courses", "College", "Learn", "Free guides", "Who we teach", "Countries", "Policies"]);
  assert.match(footer, /<div className="min-w-0 lg:col-span-4">/, "the e-mail address fits on one line");
  assert.match(footer, /footer-navigation min-w-0 lg:col-span-8/);
  assert.doesNotMatch(footer, /grid content-start gap-y-8/, "no column stacks several groups");
  const css = read("src/app/globals.css");
  assert.match(css, /\.footer-navigation \{ display: grid; grid-template-columns: repeat\(2, minmax\(0, 1fr\)\); align-items: start;/);
  assert.match(css, /@media \(min-width: 1024px\) \{ \.footer-navigation \{ grid-template-columns: repeat\(4, minmax\(0, 1fr\)\); \} \}/);
});

test("every breadcrumb is the one component, above the page heading", () => {
  const files = [];
  const walk = (dir) => { for (const name of readdirSync(dir)) { const path = join(dir, name); if (statSync(path).isDirectory()) walk(path); else if (/\.jsx?$/.test(name)) files.push(path); } };
  walk(new URL("../src", import.meta.url).pathname);
  const drawn = files.filter((file) => readFileSync(file, "utf8").includes('aria-label="Breadcrumb"')).map((file) => file.replace(/^.*\/src\//, "src/"));
  assert.deepEqual(drawn, ["src/components/site/breadcrumbs.jsx"]);
  const chrome = read("src/components/site/chrome.jsx");
  for (const hero of chrome.split(/function BoardHero|export function PageHero/).slice(1)) {
    assert.ok(hero.indexOf("<Breadcrumbs items={breadcrumbs} />") > -1 && hero.indexOf("<Breadcrumbs items={breadcrumbs} />") < hero.indexOf("<h1"), "breadcrumb before the heading");
  }
  for (const page of ["src/app/(site)/courses/[slug]/page.jsx", "src/app/(site)/glossary/page.jsx", "src/app/(site)/surahs/page.jsx", "src/app/(site)/surahs/last-10-surahs/page.jsx", "src/app/(site)/surahs/[surah]/page.jsx", "src/app/(site)/blog/[slug]/page.jsx", "src/components/site/learning-guide-page.jsx", "src/components/site/location-page.jsx", "src/components/site/us-state-page.jsx"]) {
    assert.match(read(page), /<PageHero [^>]*breadcrumbs=\{/, page);
  }
});

test("the header shows the trial link once, as its button, and no entry wraps", () => {
  const layout = read("src/app/(site)/layout.jsx");
  assert.match(layout, /\.filter\(\(\{ href \}\) => !\/\^\\\/free-trial\\\/\?\(\?:\[\?#\]\|\$\)\/\.test\(href \|\| ""\)\)/);
  const header = read("src/components/site/header.jsx");
  assert.equal((header.match(/whitespace-nowrap rounded-full px-3\.5 py-2 text-\[0\.95rem\]/g) || []).length, 2);
});

test("empty paragraphs and headings from the editor are dropped, a picture on its own is kept", () => {
  const html = cleanHtml('<p></p><p> &nbsp; </p><p><br></p><h2></h2><h2>Fees</h2><p>One lesson a week.</p><p><img src="https://example.com/a.png" alt="a"></p><p><a href="/pricing">Fees</a></p>');
  assert.equal(html.match(/<p>/g).length, 3);
  assert.doesNotMatch(html, /<h2><\/h2>|<p>\s*<\/p>/);
  assert.match(html, /<h2>Fees<\/h2>/);
  assert.match(html, /<img src="https:\/\/example\.com\/a\.png"/);
});
