"use client";
import { useId, useState } from "react";
import { clsx } from "clsx";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { AREAS, LETTERS, LETTER_FINDER, PLACES, letterFacts, secondPlace } from "@/lib/makharij";

// The drawing of the makharij chart (scripts/lesson-plates/plates.mjs), one shape per area so that one of them can be lit.
const SHAPES = {
  nose: ["M103 262C122 250 132 214 162 191 202 166 270 170 302 192 326 210 336 250 340 292L322 290C312 262 292 250 262 244 218 236 176 240 152 254 137 262 118 268 103 262Z", "#cfd8ee"],
  mouth: ["M120 296C126 274 152 262 192 260 232 258 264 262 284 272 304 282 314 300 316 326 320 300 330 292 340 292 356 330 352 420 352 498L300 498C299 462 303 436 306 408 310 372 306 348 292 330 262 296 200 288 160 296 140 300 128 308 122 318Z", "#fbe7ad"],
  throat: ["M340 292C356 330 352 420 352 498L300 498C299 462 303 436 306 408 309 380 307 356 300 340 312 336 316 326 318 314 322 298 330 292 340 292Z", "#f2c4bd"],
};

// The tongue at rest, and how it reaches the place of a letter: the tip rises (or stays low), or the middle or the back does.
const ROOT = "C308 362 303 404 298 444L240 446C214 424 184 404 164 376";
const REST = `M124 320C130 304 158 294 192 292 236 290 278 304 294 334${ROOT} 152 356 138 342 126 332 121 328 121 324 124 320Z`;
const tip = (x, y, bend) => `M${x} ${y}C${x + 15} ${y} ${x + 36} ${bend} 212 292 248 292 281 306 294 334${ROOT} 150 354 ${x + 3} 340 ${x - 5} ${y + 26} ${x - 9} ${y + 14} ${x - 10} ${y} ${x} ${y}Z`;
const TONGUE = {
  5: `M128 322C138 310 176 306 212 308 252 310 270 288 298 287 314 290 306 330 302 366 302 396 300 424 298 444L240 446C214 424 184 404 164 376 152 356 140 344 129 334 124 330 124 326 128 322Z`,
  6: `M128 322C138 308 172 304 202 302 232 298 244 270 268 269 290 270 300 312 300 348 304 384 300 416 298 444L240 446C214 424 184 404 164 376 152 356 140 344 129 334 124 330 124 326 128 322Z`,
  7: `M126 324C138 310 166 266 204 265 244 266 282 300 294 334${ROOT} 152 356 140 344 128 336 122 332 122 328 126 324Z`,
  9: tip(143, 275, 288),
  10: tip(135, 282, 293),
  11: tip(154, 272, 286),
  12: tip(127, 294, 298),
  13: "M118 319C132 312 160 298 194 294 238 291 279 304 294 334C308 362 303 404 298 444L240 446C214 424 184 404 164 376 152 356 138 342 122 328 116 324 114 321 118 319Z",
  14: "M125 332C134 314 160 298 194 294 238 291 279 304 294 334C308 362 303 404 298 444L240 446C214 424 184 404 164 376 152 362 138 352 128 342 122 338 122 335 125 332Z",
};

function Spot({ place, second }) {
  const { x, y, area } = PLACES[place], { colour } = AREAS[area];
  // As a second place the open mouth is marked at the back, where the raised tongue of ya leaves room.
  if (second) return <circle cx={place === 1 ? 300 : x} cy={place === 1 ? 304 : y} r="8" fill="#fffaf0" stroke={colour} strokeWidth="4" />;
  // The side of the tongue is a long place, so it is marked as a line and not as a point.
  if (place === 8) return <g fill="none"><path d="M172 296C212 288 250 292 276 310" stroke="#fffaf0" strokeWidth="20" /><path d="M172 296C212 288 250 292 276 310" stroke={colour} strokeWidth="12" /></g>;
  return <><circle cx={x} cy={y} r="22" fill={colour} opacity=".22" /><circle cx={x} cy={y} r="10" fill={colour} stroke="#fffaf0" strokeWidth="4" /></>;
}

function Mouth({ place, second }) {
  const lit = PLACES[place].area;
  const paint = (area, fill) => ({ fill: area === lit ? fill : "#fff6e2", stroke: area === lit ? AREAS[area].colour : "#b9a986", strokeWidth: area === lit ? 4 : 2 });
  return (
    <svg viewBox="34 150 340 348" className="mx-auto block h-auto w-full max-w-[14rem] rounded-lg bg-white sm:max-w-none" aria-hidden="true" focusable="false" strokeLinecap="round" strokeLinejoin="round">
      <path d="M300 8C205 8 132 52 114 122 107 148 110 164 100 184L62 240C54 254 61 264 78 266L101 270C99 281 92 287 84 293 77 300 84 308 98 309L98 323C82 323 77 333 88 341 97 347 96 354 90 364 84 382 92 401 113 409 152 420 192 420 216 442 233 458 236 478 236 498L446 498C438 440 428 384 434 344 442 304 478 262 482 210 490 98 418 8 300 8Z" fill="#f7e8cf" stroke="#0d4a1c" strokeWidth="5" />
      {Object.entries(SHAPES).map(([area, [d, fill]]) => <path key={area} d={d} {...paint(area, fill)} />)}
      <path d={TONGUE[place] || REST} {...paint("tongue", "#bfe3ae")} />
      <path d="M304 386H351M301 444H352" stroke={lit === "throat" ? AREAS.throat.colour : "#b9a986"} strokeWidth="2.6" strokeDasharray="3 9" />
      <path d="M118 292C124 270 152 258 192 256 234 254 268 258 288 268 312 280 322 302 320 330" fill="none" stroke="#c98a6a" strokeWidth="9" />
      <path d="M107 292H121L117 314C115 319 110 319 108 314ZM107 342H121L117 322C115 317 110 317 108 322Z" fill="#fff" stroke="#0d4a1c" strokeWidth="2.4" />
      <path d="M101 272C99 282 92 288 84 294 77 300 84 309 99 310M99 323C82 323 77 333 88 341" fill="none" stroke={lit === "lips" ? AREAS.lips.colour : "#c98a6a"} strokeWidth="8" />
      {second && <Spot place={second} second />}
      <Spot place={place} />
    </svg>
  );
}

const byLetter = new Map(LETTERS.map((entry) => [entry.letter, entry]));

// The letters are set in Amiri Quran, which the verse at the top of the page has loaded already. It sits low on its line, so they are lifted.

/**
 * All letters as buttons. The chosen one is shown in a drawing of the mouth and throat, with what it does in the rules of Tajweed.
 * Without JavaScript the first letter stays open, and the article's own table lists every letter with its place.
 */
export function LetterFinder({ initial = "ع" }) {
  const [chosen, setChosen] = useState(initial);
  const resultId = useId();
  const { letter, name, place, word, ref, said, near } = byLetter.get(chosen);
  const { area, text } = PLACES[place], { colour, name: areaName } = AREAS[area], second = secondPlace(letter), facts = letterFacts(letter);
  return (
    <section aria-labelledby={LETTER_FINDER.id} className="long-article-copy mb-10 mt-9 max-w-[68ch] print:hidden">
      <div className="prose-oqc"><h2 id={LETTER_FINDER.id}>{LETTER_FINDER.title}</h2></div>
      <div dir="rtl" role="group" aria-label="Arabic letters" className="mt-4 grid grid-cols-6 gap-1.5 sm:grid-cols-10 sm:gap-2">
        {LETTERS.map((entry) => (
          <button key={entry.letter} type="button" aria-pressed={entry.letter === chosen} aria-controls={resultId} onClick={() => setChosen(entry.letter)}
            className={clsx("flex h-12 items-center justify-center rounded-lg border", entry.letter === chosen ? "border-mushaf-900 bg-mushaf-900 text-white" : "border-line-strong bg-white text-mushaf-900 hover:border-leaf-600 hover:bg-leaf-50")}>
            <span lang="ar" className="quran-text relative -top-[0.3em] text-[1.6rem] leading-none">{entry.letter}</span><span dir="ltr" className="sr-only">{entry.name}</span>
          </button>
        ))}
      </div>
      <div id={resultId} className="mt-4 grid items-center gap-x-7 gap-y-4 rounded-lg border border-gold-300 bg-cream p-5 sm:grid-cols-[17rem_minmax(0,1fr)] sm:p-6">
        <Mouth place={place} second={second?.place} />
        <div className="min-w-0">
          <div aria-live="polite">
            <p className="flex items-center gap-4">
              <span lang="ar" dir="rtl" className="quran-text relative -top-[0.32em] text-[3.4rem] leading-[1.25]" style={{ color: colour }}>{letter}</span>
              <span><strong className="block text-xl text-mushaf-900">{name}</strong><span className="font-semibold" style={{ color: colour }}>{areaName}</span></span>
            </p>
            <p className="mt-2 leading-relaxed text-ink">It is formed {text}.{second ? ` ${second.text}` : ""}</p>
          </div>
          <p className="mt-2 leading-relaxed text-ink"><span lang="ar" dir="rtl" className="quran-text text-[1.6rem] text-mushaf-900">{word}</span> <em>{said}</em> <span className="text-ink-soft">({ref})</span></p>
          {near.length > 0 && (
            <p className="mt-2 flex flex-wrap items-center gap-2 text-ink">Easily confused with
              {near.map((other) => <button key={other} type="button" onClick={() => setChosen(other)} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line-strong bg-white px-3 font-semibold text-leaf-700 hover:border-leaf-600"><span lang="ar" className="quran-text relative -top-[0.26em] text-[1.4rem] leading-none">{other}</span> {byLetter.get(other).name}</button>)}
            </p>
          )}
        </div>
        <dl className={clsx("grid gap-x-7 sm:col-span-2", facts.length === 3 ? "sm:grid-cols-3" : facts.length > 1 && "sm:grid-cols-2")}>
          {facts.map(({ label, text: fact, href }) => (
            <div key={label} className="border-t border-gold-300 py-3">
              <dt><Link href={href} prefetch={false} className="inline-block py-0.5 text-[0.95rem] font-semibold text-leaf-700 underline underline-offset-4">{label}</Link></dt>
              <dd className="mt-1 leading-snug text-ink">{fact}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="mt-3 text-[0.95rem] text-ink-soft">A drawing shows the place, not the sound. Let a teacher hear you say the letter.</p>
    </section>
  );
}
