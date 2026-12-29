"use client";
import { useState } from "react";
import { clsx } from "clsx";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { LETTER_TESTS, TEST_LETTERS, letterAnswer } from "@/lib/practice/letters";

const NAMES = new Map(TEST_LETTERS.map(({ letter, name }) => [letter, name.replace(/\p{Ll}/u, (first) => first.toUpperCase())]));
const LOOK = {
  open: "border-line-strong bg-white text-mushaf-900 hover:border-leaf-600 hover:bg-leaf-50",
  right: "border-leaf-600 bg-leaf-100 text-mushaf-900",
  wrong: "border-rose-600 bg-white text-ink-soft",
  missed: "border-dashed border-gold-600 bg-gold-100 text-mushaf-900",
};
const SPOKEN = { open: "", right: ", yes", wrong: ", no", missed: ", you missed this one" };

/** Tap every letter that belongs to the rule. Each tap is answered at once, with the reason when it was the wrong one. */
export function LetterTest({ set }) {
  const { letters, task, next } = LETTER_TESTS[set], total = letters.length;
  const [tapped, setTapped] = useState([]), [shown, setShown] = useState(false);
  const found = tapped.filter((letter) => letters.includes(letter)).length, slips = tapped.length - found;
  const finished = shown || found === total, last = tapped.at(-1);
  const stateOf = (letter) => (tapped.includes(letter) ? (letters.includes(letter) ? "right" : "wrong") : shown && letters.includes(letter) ? "missed" : "open");
  const answer = last && letterAnswer(set, last);
  const said = shown ? `You found ${found}. The ones you missed are yellow.`
    : found === total ? (slips ? `That is all of them, with ${slips === 1 ? "one slip" : `${slips} slips`}.` : "That is all of them, and not one slip.")
    : last ? `${NAMES.get(last)}: ${answer.right ? "yes." : `no. ${answer.why}`}` : "Each tap is answered at once.";
  return (
    <>
      <p className="leading-relaxed text-ink">{task}</p>
      <div dir="rtl" role="group" aria-label="Arabic letters" className="mt-4 grid grid-cols-7 gap-1.5 sm:gap-2">
        {TEST_LETTERS.map(({ letter, name }) => {
          const state = stateOf(letter);
          return (
            <button key={letter} type="button" aria-pressed={tapped.includes(letter)} aria-disabled={finished || state !== "open"}
              onClick={() => { if (!finished && state === "open") setTapped([...tapped, letter]); }}
              className={clsx("relative flex h-12 items-center justify-center rounded-lg border sm:h-14", LOOK[state])}>
              <span lang="ar" className="quran-text relative -top-[0.3em] text-[1.6rem] leading-none">{letter}</span>
              <span dir="ltr" className="sr-only">{name}{SPOKEN[state]}</span>
              {(state === "right" || state === "wrong") && <span aria-hidden="true" className={clsx("absolute left-1 top-1 text-[0.7rem] font-bold leading-none", state === "right" ? "text-leaf-700" : "text-rose-600")}>{state === "right" ? "✓" : "✕"}</span>}
            </button>
          );
        })}
      </div>
      <div className="mt-4 min-h-[3.6rem] leading-relaxed text-ink" aria-live="polite"><p className="font-bold text-mushaf-900">{found} of {total}</p><p>{said}</p></div>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3">
        {!finished && <button type="button" className="btn btn-outline" onClick={() => setShown(true)}>Show me the rest</button>}
        {finished && <Link href={next.href} className="btn btn-primary">{next.label}</Link>}
        {(shown || tapped.length > 0) && <button type="button" className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4" onClick={() => { setTapped([]); setShown(false); }}>Start again</button>}
      </div>
      {finished && <p className="mt-4 text-[0.95rem] text-ink-soft">Knowing the letters is half of it. In a <Link href="/free-trial" className="underline underline-offset-4">free trial</Link> a teacher hears how you say them.</p>}
    </>
  );
}
