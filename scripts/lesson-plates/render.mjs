// Draws the lesson plates with Chromium.   node scripts/lesson-plates/render.mjs OUTDIR [name...]
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";
import { CSS } from "./theme.mjs";
import { PLATES } from "./plates.mjs";

const [out, ...only] = process.argv.slice(2);
if (!out) { console.error("Usage: node scripts/lesson-plates/render.mjs OUTDIR [name...]"); process.exit(2); }
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ["--no-sandbox"] });

// Runs in the page: makes the letters of a [data-fit] box as large as the box allows, starting from the size it names.
function fit() {
  for (const box of document.querySelectorAll("[data-fit]")) {
    let size = Number(box.dataset.fit);
    const text = box.firstElementChild, tooLarge = () => box.scrollHeight > box.clientHeight || text.scrollWidth > box.clientWidth;
    for (text.style.fontSize = `${size}px`; tooLarge() && size > 24; text.style.fontSize = `${size}px`) size -= 1;
  }
  // The border is a tile of 50 pixels, so a plate that grows with its text ends on a whole tile.
  const plate = document.querySelector(".plate");
  if (plate.style.height === "auto") plate.style.height = `${Math.ceil(plate.scrollHeight / 50) * 50}px`;
}

// Runs in the page: places each note beside its letters and draws a pen line between them.
function draw(notes) {
  const plate = document.querySelector(".plate"), box = plate.getBoundingClientRect();
  const ink = document.createElementNS("http://www.w3.org/2000/svg", "svg"); ink.setAttribute("class", "ink"); plate.append(ink);
  for (const { on, nth = 0, text, x, y, colour, size = 34, from = "top", bend = 0.22, tip = 0, ring = false, lift = 6 } of notes) {
    const target = [...document.querySelectorAll(on)].at(nth);
    if (!target) throw new Error(`No letters for the note "${text}"`);
    const rects = [...target.getClientRects()], r = rects[0], c = colour || getComputedStyle(target).color;
    const note = document.createElement("div"); note.className = "note hand"; note.innerHTML = text; note.style.cssText = `left:${x}px;top:${y}px;color:${c};font-size:${size}px`; plate.append(note);
    const n = note.getBoundingClientRect();
    const start = { top: [n.left + n.width * 0.5, n.top - 2], bottom: [n.left + n.width * 0.5, n.bottom - 4], left: [n.left - 10, n.top + n.height * 0.45], right: [n.right + 10, n.top + n.height * 0.45] }[from];
    const above = start[1] < r.top + r.height / 2, end = [r.left + r.width / 2 + tip, above ? r.top + r.height * 0.22 - lift : r.bottom - r.height * 0.16 + lift];
    const mid = [(start[0] + end[0]) / 2 + (end[1] - start[1]) * bend, (start[1] + end[1]) / 2 - (end[0] - start[0]) * bend];
    const angle = Math.atan2(end[1] - mid[1], end[0] - mid[0]), head = (turn) => `${end[0] - 17 * Math.cos(angle + turn)} ${end[1] - 17 * Math.sin(angle + turn)}`;
    const add = (d) => { const p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("d", d); p.setAttribute("stroke", c); ink.append(p); };
    add(`M${start} Q${mid} ${end}`); add(`M${head(0.5)} L${end} L${head(-0.5)}`);
    if (ring) add(`M${r.left - 8} ${r.top + r.height * 0.55} a${r.width / 2 + 9} ${r.height * 0.3} 0 1 1 1 9`);
  }
  return { width: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight, box: [box.width, box.height] };
}

for (const [name, { html, notes = [], width = 1200, height = 800, css = "", grow = false }] of Object.entries(PLATES)) {
  if (only.length && !only.includes(name)) continue;
  const page = await browser.newPage({ viewport: { width, height } });
  await page.setContent(`<!doctype html><html lang="en"><meta charset="utf-8"><style>${CSS}${css}</style><style>:root{--w:${width}px;--h:${grow ? "auto" : `${height}px`}}</style><body>${html}</body></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(fit);
  const size = await page.evaluate(draw, notes);
  if (size.width > width || (!grow && size.height > height)) console.warn(`${name}: drawn larger than its plate`, size);
  await page.screenshot({ path: `${out}/${name}.png`, fullPage: grow });
  await page.close();
}
await browser.close();
