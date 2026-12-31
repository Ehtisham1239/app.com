import sanitizeHtml from "sanitize-html";
import { restoreLegacyParagraphTables } from "./legacy-table-markup.js";
import { plainChoiceLink } from "./plain-choice-link.js";

// Editors often paste our own pages as full https:// links. Left as they are, those links open
// a new tab and hide the referrer, so analytics counts the next page as a new "Direct" visit.
const ownSite = /^https?:\/\/(?:www\.)?onlinequrancollege\.com(?=[/?#]|$)/i;

// "/blog/x" for a link to one of our own pages, null for everything else.
// "/blog/x/" would answer with a redirect first, so the last slash is dropped here.
function ownPath(href = "") {
  const path = ownSite.test(href) ? href.replace(ownSite, "").replace(/^(?!\/)/, "/") : href;
  return /^\/(?!\/)/.test(path) ? plainChoiceLink(path.replace(/^(\/[^?#]*?)\/+(?=[?#]|$)/, "$1")) : null;
}

// Admin-written HTML is cleaned before it is rendered on the public site.
// Keep table structure and a narrow, safe set of presentation attributes so the
// public page preserves the rows, columns, widths and alignment authored in CMS.
const tableLength = /^(?:\d+(?:\.\d+)?(?:px|%|em|rem)|auto)$/i;
const tableAlignment = /^(?:left|center|right|justify|start|end)$/i;
const verticalAlignment = /^(?:top|middle|bottom)$/i;
const safeColour = /^(?:#[0-9a-f]{3,8}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%]+\)|transparent)$/i;

const options = {
  allowedTags: [
    "p", "br", "h2", "h3", "h4", "strong", "b", "em", "i", "u", "s", "a", "ul", "ol", "li",
    "blockquote", "hr", "img", "figure", "figcaption", "span", "code", "pre", "table", "caption",
    "colgroup", "col", "thead", "tbody", "tfoot", "tr", "th", "td",
  ],
  allowedAttributes: {
    a: ["href", "title", "target", "rel"],
    img: ["src", "alt", "title", "width", "height", "loading", "decoding"],
    span: ["lang", "dir", "class"],
    p: ["dir", "lang"],
    table: ["style"],
    col: ["style", "width"],
    caption: ["style"],
    th: ["colspan", "rowspan", "style", { name: "scope", values: ["col", "row", "colgroup", "rowgroup"] }],
    td: ["colspan", "rowspan", "style"],
  },
  allowedStyles: {
    table: {
      width: [tableLength],
      "border-collapse": [/^(?:collapse|separate)$/i],
    },
    col: {
      width: [tableLength],
    },
    caption: {
      "text-align": [tableAlignment],
    },
    th: {
      width: [tableLength],
      "text-align": [tableAlignment],
      "vertical-align": [verticalAlignment],
      "background-color": [safeColour],
      color: [safeColour],
      "font-weight": [/^(?:normal|bold|[1-9]00)$/i],
      "font-style": [/^(?:normal|italic)$/i],
      "text-decoration": [/^(?:none|underline|line-through)$/i],
    },
    td: {
      width: [tableLength],
      "text-align": [tableAlignment],
      "vertical-align": [verticalAlignment],
      "background-color": [safeColour],
      color: [safeColour],
      "font-weight": [/^(?:normal|bold|[1-9]00)$/i],
      "font-style": [/^(?:normal|italic)$/i],
      "text-decoration": [/^(?:none|underline|line-through)$/i],
    },
  },
  allowedClasses: { span: ["arabic"] },
  allowedSchemes: ["http", "https", "mailto", "tel"],
  // The editor leaves empty paragraphs behind (up to 42 in one article on 31 Dec 2026) and once an empty heading.
  // Each showed as a gap in the article and an empty heading also as an empty entry for screen readers.
  // A paragraph holding only a picture keeps it.
  exclusiveFilter: (frame) => ["p", "h2", "h3", "h4"].includes(frame.tag) && !frame.text.replace(/&nbsp;|\u00a0/g, " ").trim() && !frame.mediaChildren.length,
  transformTags: {
    a: (tagName, attribs) => {
      const path = ownPath(attribs.href);
      if (path) return { tagName, attribs: { href: path, ...(attribs.title ? { title: attribs.title } : {}) } };
      const external = /^https?:\/\//i.test(attribs.href || "");
      return {
        tagName,
        attribs: external ? { ...attribs, target: "_blank", rel: "noopener noreferrer" } : attribs,
      };
    },
    img: (tagName, attribs) => ({ tagName, attribs: { ...attribs, alt: attribs.alt ?? "", loading: "lazy", decoding: "async" } }),
  },
};

function addResponsiveTableRegions(html) {
  let depth = 0;
  let tableStart = 0;
  let copiedUntil = 0;
  let tableNumber = 0;
  let result = "";

  for (const tag of html.matchAll(/<(\/?)table\b[^>]*>/gi)) {
    if (!tag[1]) {
      if (depth === 0) tableStart = tag.index;
      depth += 1;
    } else if (depth > 0) {
      depth -= 1;
      if (depth !== 0) continue;

      const end = tag.index + tag[0].length;
      result += html.slice(copiedUntil, tableStart);
      result += '<div class="article-table-scroll" role="region" aria-label="Scrollable table ' + ++tableNumber + '" tabindex="0">' + html.slice(tableStart, end) + "</div>";
      copiedUntil = end;
    }
  }

  return result + html.slice(copiedUntil);
}

// Text pasted into the editor often carries the space beside a link inside it, or an underline tag around its words.
// Both show as an underline that runs past the words, so the space moves outside and the extra tag goes.
// A link with nothing in it is dropped: keyboard and screen-reader users would land on an empty stop.
// A link to one of our pages whose words are only an address of the site gets that page's title (see link-titles.js).
const escapeText = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function titleForAddressText(open, words, titles) {
  if (!titles?.size) return null;
  const href = open.match(/\shref="([^"]*)"/)?.[1]?.replace(/&amp;/g, "&");
  if (!href || !href.startsWith("/")) return null;
  const shown = words.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim();
  const shownPath = ownSite.test(shown) ? shown.replace(ownSite, "") || "/" : shown;
  const path = href.split(/[?#]/)[0];
  // Only when the words are the address itself (with or without https://www…), never when an editor wrote words.
  if (!/^(?:https?:\/\/|\/)/i.test(shown) || shownPath.split(/[?#]/)[0].replace(/\/+$/, "") !== path.replace(/\/+$/, "")) return null;
  const title = titles.get(path);
  return title ? escapeText(title) : null;
}

function tidyLinks(html, titles) {
  return html.replace(/(<a\b[^>]*>)([\s\S]*?)<\/a>/g, (_, open, inner) => {
    const [, before, words, after] = inner.replace(/<\/?u>/g, "").match(/^((?:\s|&nbsp;)*)([\s\S]*?)((?:\s|&nbsp;)*)$/);
    return words ? `${before}${open}${titleForAddressText(open, words, titles) ?? words}</a>${after}` : before;
  });
}

/** Clean CMS HTML for the public site. `titles` (from getLinkTitles) names links whose text is only an address. */
export function cleanHtml(html = "", { titles } = {}) {
  const safeHtml = tidyLinks(sanitizeHtml(html || "", options), titles);
  return addResponsiveTableRegions(restoreLegacyParagraphTables(safeHtml));
}
