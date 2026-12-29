// The text of a place page that belongs to that place alone (owner, 29 Dec 2026: every page is open to search, none hidden).
// The CMS page (locations-{country}[-{city}]) wins as soon as it has a text of its own; these guides stand in until then.
// Written in a small Markdown: "## heading", "- item", "| table |", **bold**, [link](/path) and {Arabic letters}.
import { AUSTRALIA } from "./australia.js";
import { CANADA } from "./canada.js";
import { EUROPE_CITIES } from "./europe-cities.js";
import { EUROPE_COUNTRIES } from "./europe-countries.js";
import { UNITED_KINGDOM } from "./united-kingdom.js";
import { US_STATE_GUIDES } from "./us-states.js";

export const PLACE_GUIDES = { ...EUROPE_COUNTRIES, ...EUROPE_CITIES, ...UNITED_KINGDOM, ...CANADA, ...US_STATE_GUIDES, ...AUSTRALIA };
/** The day the guides last changed, for the sitemap. */
export const PLACE_GUIDES_UPDATED = "2026-12-29";

const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const inline = (text) => escape(text)
  .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
  .replace(/\[([^\]]+)\]\(((?:https:\/\/|\/)[^)\s]+)\)/g, '<a href="$2">$1</a>')
  .replace(/\{([^}]+)\}/g, '<span lang="ar" dir="rtl" class="arabic">$1</span>');
const cells = (line) => line.split("|").slice(1, -1).map((cell) => inline(cell.trim()));

function table(lines) {
  const [head, ...rows] = lines.map(cells);
  return `<table><thead><tr>${head.map((cell) => `<th scope="col">${cell}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}

export function guideHtml(source) {
  return source.trim().split(/\n\s*\n/).map((block) => {
    const lines = block.trim().split("\n").map((line) => line.trim());
    if (lines[0].startsWith("## ")) return `<h2>${inline(lines[0].slice(3))}</h2>${lines.length > 1 ? guideHtml(lines.slice(1).join("\n")) : ""}`;
    if (lines[0].startsWith("### ")) return `<h3>${inline(lines[0].slice(4))}</h3>${lines.length > 1 ? guideHtml(lines.slice(1).join("\n")) : ""}`;
    if (lines[0].startsWith("|")) return table(lines);
    if (lines[0].startsWith("- ")) return `<ul>${lines.map((line) => `<li>${inline(line.replace(/^- /, ""))}</li>`).join("")}</ul>`;
    return `<p>${inline(lines.join(" "))}</p>`;
  }).join("\n");
}

const rendered = new Map();
const htmlOf = (key) => rendered.get(key) ?? rendered.set(key, guideHtml(PLACE_GUIDES[key].body)).get(key);

/** The CMS row of a place, completed by its guide while the row has no text. A search title or description from the CMS stays. */
export function withPlaceGuide(page, country, city) {
  const key = `${country}${city ? `/${city}` : ""}`, guide = PLACE_GUIDES[key];
  if (!guide || page?.body_html?.trim()) return page;
  return { ...(page || {}), body_html: htmlOf(key), seo_title: page?.seo_title || guide.title, seo_description: page?.seo_description || guide.description, place_intro: guide.intro };
}
