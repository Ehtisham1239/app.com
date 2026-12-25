import { feeAnswer } from "./fee-answer.js";

// A direct answer shown at the top of articles that rank for a question, built from live
// site data so it never disagrees with the pricing page. Search Console (28 days to 3 Nov
// 2026): "how much do online quran classes cost in the uk?" at position ~9 lands on the
// UK fees article, which explained how to compare but never gave the figure.
const ARTICLE_ANSWERS = {
  "online-quran-class-fees-uk-comparison": ({ plans, fx }) => {
    const fee = feeAnswer(plans, fx, "GBP");
    return fee && { question: "How much do online Quran classes cost in the UK?", answer: fee.answer, link: { label: "Compare fees and packages", href: "/pricing?currency=GBP" } };
  },
};

export const SIBLING_ARTICLE_SLUG = "family-quran-learning-multiple-children";
export const SIBLING_ANSWER = {
  question: "Can siblings take online Quran classes with the same academy?",
  answer: "Yes. Siblings can enrol at Online Quran College and take separate live, one-to-one lessons matched to each child's reading level. If they share a device, ask Admissions for back-to-back slots. Admissions confirms teacher availability and any sibling discount before you enrol.",
  link: { label: "Compare sibling fees", href: "/pricing#compare-plans" },
};

export const articleNeedsAnswer = (slug) => Boolean(ARTICLE_ANSWERS[slug]);
export function articleAnswer(slug, data) {
  if (slug === SIBLING_ARTICLE_SLUG) return SIBLING_ANSWER;
  return ARTICLE_ANSWERS[slug]?.(data) || null;
}

const ENTITIES = { "&amp;": "&", "&quot;": "\"", "&#39;": "'", "&#x27;": "'", "&rsquo;": "’", "&lsquo;": "‘", "&ldquo;": "“", "&rdquo;": "”", "&nbsp;": " ", "&lt;": "<", "&gt;": ">", "&ndash;": "–", "&mdash;": "—" };
const plain = (html) => html.replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, (e) => ENTITIES[e.toLowerCase()] ?? e).replace(/\s+/g, " ").replace(/ (?=[.,;:!?])/g, "").trim();

const shorten = (answer) => {
  if (answer.length <= 320) return answer;
  const cut = answer.slice(0, 320);
  const stop = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("? "), cut.lastIndexOf("! "));
  return stop > 120 ? cut.slice(0, stop + 1) : cut.replace(/\s+\S*$/, "") + "…";
};
const isQuestion = (text) => /\?$/.test(text) && text.length >= 12 && text.length <= 160;

// Questions written as bold text at the start of a paragraph, with the answer after them (25 Dec 2026). Two or more in one
// section are a question list; a single one is usually a call to action ("Ready to begin?"), so it is left out.
function boldQuestions(section) {
  const found = [...section.matchAll(/<p\b[^>]*>\s*<strong>([\s\S]*?)<\/strong>([\s\S]*?)<\/p>/gi)]
    .map(([, question, answer]) => ({ question: plain(question), answer: plain(answer) }))
    .filter((f) => isQuestion(f.question) && f.answer.length >= 40);
  return found.length > 1 ? found : [];
}

// AEO (19 Nov 2026): the question headings (h2/h3) an article already shows, each paired with the
// first paragraph printed under it. Only visible text is used, so the FAQPage markup always
// matches the page. Answers are cut at a sentence end near 320 characters.
export function articleQuestionAnswers(html = "", limit = 6) {
  const out = [];
  const add = (question, answer) => {
    if (answer.length >= 40 && out.length < limit && !out.some((f) => f.question === question)) out.push({ question, answer: shorten(answer) });
  };
  const parts = String(html).split(/<h[23]\b[^>]*>/i).slice(1);
  for (const part of parts) {
    const end = part.search(/<\/h[23]>/i);
    if (end < 0) continue;
    const heading = plain(part.slice(0, end)).replace(/^\d+[.)]\s*/, "");
    const section = part.slice(end);
    if (isQuestion(heading)) {
      const para = section.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i);
      add(heading, para ? plain(para[1]) : "");
    } else for (const { question, answer } of boldQuestions(section)) add(question, answer);
    if (out.length >= limit) break;
  }
  return out;
}
