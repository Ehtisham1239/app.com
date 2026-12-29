"use client";
import dynamic from "next/dynamic";

// Each tool is a file of its own: a guide loads the one it shows, and the other articles load none.
const TOOLS = {
  letters: dynamic(() => import("@/components/site/practice/letter-test").then((module) => module.LetterTest)),
  quiz: dynamic(() => import("@/components/site/practice/quiz").then((module) => module.Quiz)),
  juz: dynamic(() => import("@/components/site/practice/juz-finder").then((module) => module.JuzFinder)),
  time: dynamic(() => import("@/components/site/practice/reading-time").then((module) => module.ReadingTime)),
  hifz: dynamic(() => import("@/components/site/practice/hifz-time").then((module) => module.HifzTime)),
  start: dynamic(() => import("@/components/site/practice/start-check").then((module) => module.StartCheck)),
};

/** One tool in its frame, for a page that is not an article. */
export function PracticeBox({ tool, set, path }) {
  const Tool = TOOLS[tool];
  return <div className="rounded-lg border border-gold-300 bg-cream p-4 sm:p-6"><Tool set={set} path={path} /></div>;
}

/** The test, quiz or calculator of a guide (src/lib/practice/index.js), under a heading like the others in the article. */
export function ArticlePractice({ practice: { tool, set, id, title }, path }) {
  return (
    <section aria-labelledby={id} className="long-article-copy mb-10 mt-9 max-w-[68ch] print:hidden">
      <div className="prose-oqc"><h2 id={id}>{title}</h2></div>
      <div className="mt-4"><PracticeBox tool={tool} set={set} path={path} /></div>
    </section>
  );
}
