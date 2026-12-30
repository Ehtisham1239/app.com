"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { clsx } from "clsx";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { QUIZZES } from "@/lib/practice/quiz";

const labelOf = (question) => question.options.find(({ key }) => key === question.answer).label;
const Phrase = ({ show, verse, className }) => <><span lang="ar" dir="rtl" className={clsx("quran-text text-mushaf-900", className)}>{show}</span>{verse && <> <span className="text-ink-soft">({verse})</span></>}</>;

/** One question at a time, each answered at once. The first round is the same for everybody, the next ones are mixed anew. */
export function Quiz({ set, path }) {
  const quiz = QUIZZES[set];
  const [seed, setSeed] = useState(1), [picked, setPicked] = useState([]), [at, setAt] = useState(0);
  const questions = useMemo(() => quiz.round(seed), [quiz, seed]);
  const top = useRef(null), moved = useRef(false);
  // After "Next" the reading position goes to the new question; on the first visit it stays where the reader is.
  useEffect(() => { if (moved.current) top.current?.focus({ preventScroll: true }); }, [at, seed]);
  const go = (index, round = seed) => { moved.current = true; if (round !== seed) { setSeed(round); setPicked([]); } setAt(index); };
  const right = questions.filter((question, i) => picked[i] === question.answer).length;

  if (at === questions.length) {
    const missed = questions.filter((question, i) => picked[i] !== question.answer);
    return (
      <div ref={top} tabIndex={-1} className="outline-none">
        <p className="text-xl font-semibold text-mushaf-900">{right} of {questions.length} right</p>
        {missed.length > 0 && <><p className="mt-2 text-ink">Look at {missed.length === 1 ? "this one" : "these"} again:</p>
          <ul className="mt-2 grid gap-1">{missed.map((question) => <li key={question.show + question.verse} className="flex flex-wrap items-baseline gap-x-3 border-t border-gold-300 py-1.5"><Phrase show={question.show} verse={question.verse} className="text-[1.5rem] leading-[2.4]" /><strong className="text-mushaf-900">{labelOf(question)}</strong></li>)}</ul></>}
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
          <button type="button" className="btn btn-primary" onClick={() => go(0, Math.floor(Math.random() * 1e9) + 2)}>Try another round</button>
          <Link href="/free-trial" className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">Read them to a teacher in a free trial</Link>
        </div>
      </div>
    );
  }

  const question = questions[at], answer = picked[at];
  return (
    <div>
      <div ref={top} tabIndex={-1} className="outline-none">
        <p className="text-[0.95rem] text-ink-soft">Question {at + 1} of {questions.length}</p>
        <p className="mt-1 leading-relaxed text-ink">{question.verse && quiz.taskInPlace ? quiz.taskInPlace : quiz.task}</p>
        <p className="mt-3 text-center"><Phrase show={question.show} verse={question.verse} className="text-[2.1rem] leading-[2.4] sm:text-[2.5rem]" /></p>
      </div>
      <div role="group" aria-label="Answers" className={clsx("mt-3 grid gap-2 sm:gap-3", question.options.length === 3 ? "sm:grid-cols-3" : "grid-cols-2")}>
        {question.options.map(({ key, label, hint }) => {
          const isRight = answer && key === question.answer, isWrong = answer === key && !isRight;
          return (
            <button key={key} type="button" aria-pressed={answer === key} aria-disabled={Boolean(answer)} onClick={() => { if (!answer) setPicked([...picked.slice(0, at), key]); }}
              className={clsx("flex min-h-14 flex-col justify-center rounded-lg border px-3 py-2 text-left leading-snug", isRight ? "border-leaf-600 bg-leaf-100" : isWrong ? "border-rose-600 bg-white" : answer ? "border-line bg-white opacity-70" : "border-line-strong bg-white hover:border-leaf-600 hover:bg-leaf-50")}>
              <span className="font-semibold text-mushaf-900">{label}{isRight && <span className="text-leaf-700"> ✓</span>}{isWrong && <span className="text-rose-600"> ✕</span>}</span>
              {hint && <span className="text-[0.92rem] text-ink-soft">{hint}</span>}
            </button>
          );
        })}
      </div>
      <div className="mt-4 min-h-[3.6rem] leading-relaxed text-ink" aria-live="polite">
        {answer && <><strong className="text-mushaf-900">{answer === question.answer ? "Right." : question.href ? "Not this time." : `Not this time. It says: ${labelOf(question).toLowerCase()}.`}</strong> {question.why}</>}
      </div>
      {answer && (
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3">
          <button type="button" className="btn btn-primary" onClick={() => go(at + 1)}>{at + 1 === questions.length ? "See my result" : "Next question"}</button>
          {answer !== question.answer && question.href && question.href !== path && <Link href={question.href} className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">Read about {labelOf(question).toLowerCase()}</Link>}
        </div>
      )}
    </div>
  );
}
