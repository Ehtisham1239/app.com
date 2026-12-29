"use client";
import { useEffect, useRef, useState } from "react";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { START_RESULTS, START_STEPS } from "@/lib/practice/start-check";

const TEXT_LINK = "inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4";

/** Five things to read aloud. The reader compares, and the first one that does not go well says where to begin. */
export function StartCheck() {
  const [at, setAt] = useState(0), [compared, setCompared] = useState(false), [result, setResult] = useState(null);
  const top = useRef(null), moved = useRef(false);
  // The reading position goes to the new step or the result; on the first visit it stays where the reader is.
  useEffect(() => { if (moved.current) top.current?.focus({ preventScroll: true }); }, [at, result]);
  const go = (step, outcome = null) => { moved.current = true; setAt(step); setCompared(false); setResult(outcome); };

  if (result) {
    const { title, text, courses, more } = START_RESULTS[result];
    return (
      <div ref={top} tabIndex={-1} className="outline-none">
        <p className="text-[0.95rem] text-ink-soft">Where you can begin</p>
        <p className="mt-1 text-xl font-semibold text-mushaf-900">{title}</p>
        <p className="mt-2 leading-relaxed text-ink">{text} In the first trial lesson a teacher hears you and tells you where to begin.</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          {/* With two courses to choose from, the form leaves the choice open. */}
          <Link href={courses.length > 1 ? "/free-trial" : `/free-trial?course=${courses[0][0]}`} className="btn btn-primary">Try it for three days, free</Link>
          {courses.map(([slug, name]) => <Link key={slug} href={`/courses/${slug}`} className={TEXT_LINK}>{name}: what you learn</Link>)}
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-x-5">
          <Link href={more[1]} className={TEXT_LINK}>{more[0]}</Link>
          <button type="button" className={TEXT_LINK} onClick={() => go(0)}>Start again</button>
        </div>
      </div>
    );
  }

  const { show, verse, ask, read, stuck } = START_STEPS[at], last = at === START_STEPS.length - 1;
  return (
    <div>
      <div ref={top} tabIndex={-1} className="outline-none">
        <p className="text-[0.95rem] text-ink-soft">Step {at + 1} of {START_STEPS.length}</p>
        <p className="mt-1 leading-relaxed text-ink">{ask}</p>
        <p className="mt-3 text-center"><span lang="ar" dir="rtl" className="quran-text text-[2.1rem] leading-[2.2] text-mushaf-900 [word-spacing:.3em] sm:text-[2.5rem]">{show}</span>{verse && <> <span className="text-ink-soft">({verse})</span></>}</p>
      </div>
      <div className="mt-3 min-h-[3.6rem] text-center leading-relaxed text-ink" aria-live="polite">{compared && <>It reads: <strong className="text-mushaf-900">{read}</strong></>}</div>
      <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
        {compared
          ? <><button type="button" className="btn btn-primary" onClick={() => (last ? go(0, "done") : go(at + 1))}>I read it like that</button><button type="button" className="btn btn-outline" onClick={() => go(0, stuck)}>Not quite</button></>
          : <button type="button" className="btn btn-primary" onClick={() => setCompared(true)}>Read it, then compare</button>}
      </div>
    </div>
  );
}
