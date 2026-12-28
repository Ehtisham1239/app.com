// Short "at a glance" facts for location and course pages, built only from data the site already shows: the published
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

// Age group, level and duration stay in the course sidebar; these are the facts it does not give.
export function courseFacts(course, plans) {
  return [
    ...(START_IF[course.slug] ? [["Start here if", START_IF[course.slug]]] : []),
    ["Lessons", lessonFact(plans)],
    ["Free trial", TRIAL_FACT],
  ];
}
