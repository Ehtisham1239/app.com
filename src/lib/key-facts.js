import { formatMoney } from "./format.js";

// Short "at a glance" facts for location, course and guide pages, built only from data the site already shows: the published
// plans, the course record and the owner's trial rule. Owner, 27 Dec 2026: "Freeze ka bjy live kro" (publish the
// planned answer-first changes now). A <dl> gives search engines and AI answers each fact with its label.

const span = (values) => (values.length ? [Math.min(...values), Math.max(...values)] : null);
const words = ([low, high], unit) => (low === high ? `${low}${unit}` : `${low} to ${high}${unit}`);

export function lessonFact(plans = []) {
  const monthly = plans.filter((p) => p.billing_period === "monthly");
  const perWeek = span(monthly.map((p) => Number(p.classes_per_week)).filter((n) => Number.isFinite(n) && n > 0));
  const minutes = span(monthly.map((p) => Number(p.duration_min)).filter((n) => Number.isFinite(n) && n > 0));
  if (!perWeek || !minutes) return "Live and one-to-one";
  return `Live and one-to-one, ${words(minutes, " minutes")} each, ${words(perWeek, "")} times a week`;
}

export const TRIAL_FACT = "3 days free, no card needed (not on the Weekend plan)";

// The Quran reading path, in the order /learn gives it: letters, reading with Tajweed, then memorising.
export const QURAN_PATH = ["noorani-qaida", "quran-nazara", "hifz-quran"];
const START_IF = {
  "noorani-qaida": "The Arabic letters are new to you",
  "quran-nazara": "You know the Arabic letters and want to read the Quran with Tajweed",
  "hifz-quran": "You can read the Quran and want to memorise it",
};

// Who each learning guide is for. The guides are the main pages for "online Quran classes for adults" and "for kids", so they
// give the facts a family compares first (28 Dec 2026).
const GUIDE_FOR = {
  "quran-for-adults": "Adults at any level, from the first letter on",
  "quran-for-kids": "Children from about 4½ years old, and teenagers",
  "quran-for-reverts": "New Muslims, with or without any Arabic",
  "female-quran-teacher": "Sisters, girls and young children",
};

// The lowest published monthly fee and what it buys. Null when no plan has a USD price, so nothing is guessed.
export function lowestFee(plans = []) {
  const rows = plans.filter((p) => p.billing_period === "monthly").flatMap((p) => (p.prices || []).filter((x) => x.currency === "USD" && Number.isFinite(x.amount_minor)).map((x) => ({ amount: x.amount_minor, perWeek: Number(p.classes_per_week) })));
  const low = rows.sort((a, b) => a.amount - b.amount)[0];
  return low ? `From ${formatMoney(low.amount, "USD")} a month${low.perWeek > 0 ? ` for ${low.perWeek} lessons a week` : ""}` : null;
}

export function guideFacts(topic, plans) {
  if (!GUIDE_FOR[topic]) return [];
  const fee = lowestFee(plans);
  return [
    ["Made for", GUIDE_FOR[topic]],
    ["Lessons", lessonFact(plans)],
    ...(fee ? [["Fees", fee, { label: "See the plans in your currency", href: "/pricing" }]] : []),
    ["Free trial", TRIAL_FACT],
  ];
}

// Age group, level and duration stay in the course sidebar; these are the facts it does not give.
export function courseFacts(course, plans) {
  return [
    ...(START_IF[course.slug] ? [["Start here if", START_IF[course.slug]]] : []),
    ["Lessons", lessonFact(plans)],
    ["Free trial", TRIAL_FACT],
  ];
}
