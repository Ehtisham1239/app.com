import { displayPrice } from "./fx.js";
import { formatMoney } from "./format.js";
import { isTrialEligible } from "./trial-eligibility.js";

// A short, direct answer to "How much do online Quran classes cost?" built from the
// published plans, so it can never disagree with the price cards. Search Console
// (25–30 Oct 2026) showed "how much do online quran classes cost in the uk?" at
// position 8, so the UK figure is given in pounds as well. Approved CMS prices win;
// a converted figure is labelled "about", and with no rates the pounds line is omitted.
export const FEE_QUESTION = "How much do online Quran classes cost?";

const range = (values) => (values.length ? [Math.min(...values), Math.max(...values)] : []);
const fmtRange = ([low, high], currency) => (low === high ? formatMoney(low, currency) : `${formatMoney(low, currency)} to ${formatMoney(high, currency)}`);

export function feeAnswer(plans, fx, localCurrency = "GBP", place = "the UK", familyDiscount = null) {
  const rows = (Array.isArray(plans) ? plans : [])
    .map((plan) => ({ plan, usd: displayPrice(plan.prices, "USD", fx), local: displayPrice(plan.prices, localCurrency, fx) }))
    .filter((row) => row.usd && Number.isFinite(row.usd.amount_minor));
  if (!rows.length) return null;

  const usd = range(rows.map((row) => row.usd.amount_minor));
  const classes = range(rows.map((row) => Number(row.plan.classes_per_week)).filter((n) => Number.isFinite(n) && n > 0));
  const minutes = range(rows.map((row) => Number(row.plan.duration_min)).filter((n) => Number.isFinite(n) && n > 0));
  const localRows = rows.filter((row) => row.local);
  const local = localCurrency !== "USD" && localRows.length === rows.length ? range(localRows.map((row) => row.local.amount_minor)) : null;
  const approximate = localRows.some((row) => row.local.approximate);

  const perWeek = classes.length && Number.isFinite(classes[0]) ? (classes[0] === classes[1] ? `${classes[0]}` : `${classes[0]} to ${classes[1]}`) : null;
  const length = minutes.length && Number.isFinite(minutes[0]) ? (minutes[0] === minutes[1] ? `${minutes[0]}-minute` : `${minutes[0]}- to ${minutes[1]}-minute`) : null;
  const lessons = perWeek && length ? ` for ${perWeek} live one-to-one ${length} classes a week` : " for live one-to-one classes";
  const sentences = [
    `Monthly fees at Online Quran College range from ${fmtRange(usd, "USD")}${lessons}.`,
    ...(local ? [`In ${place} that is ${approximate ? "about " : ""}${fmtRange(local, localCurrency)} a month${approximate ? " at the latest available exchange rate" : ""}.`] : []),
    "Every plan except the Weekend plan starts with a free 3-day trial.",
    ...(familyDiscount?.enabled && Number(familyDiscount.percent) > 0 ? [`Each additional child from the same family gets ${Number(familyDiscount.percent)}% off.`] : []),
    "The coordinator confirms the exact fee and payment currency before you enrol.",
  ];
  return { question: FEE_QUESTION, answer: sentences.join(" "), usd, local, localCurrency, approximate };
}

// The fees page answers for every market at once (2 Jan 2027): it used to give the UK figure only, so it competed with
// the UK page for the same question and left the other markets out. Each market page keeps its own currency answer.
// A currency whose rates are missing is left out rather than guessed.
export const WORLD_FEE_PLACES = [["GBP", "the UK"], ["AUD", "Australia"], ["AED", "the UAE"]];

export function worldFeeAnswer(plans, fx, familyDiscount = null) {
  const base = feeAnswer(plans, fx, "USD", "", familyDiscount);
  if (!base) return null;
  const rows = (Array.isArray(plans) ? plans : []).filter((plan) => displayPrice(plan.prices, "USD", fx));
  let converted = false;
  const markets = WORLD_FEE_PLACES.map(([currency, place]) => {
    const local = rows.map((plan) => displayPrice(plan.prices, currency, fx));
    if (!local.length || local.some((price) => !price || !Number.isFinite(price.amount_minor))) return null;
    const approximate = local.some((price) => price.approximate);
    converted ||= approximate;
    return `${approximate ? "about " : ""}${fmtRange(range(local.map((price) => price.amount_minor)), currency)} in ${place}`;
  }).filter(Boolean);
  const [first, ...rest] = base.answer.split(/(?<=\.) /);
  const local = markets.length
    ? [`A month, that is ${markets.length > 1 ? `${markets.slice(0, -1).join(", ")} and ${markets.at(-1)}` : markets[0]}${converted ? " at the latest available exchange rate" : ""}; families in Canada and other countries are quoted in US dollars.`]
    : [];
  return { ...base, answer: [first, ...local, ...rest].join(" "), markets };
}

// One row per published monthly plan for the fee table on the market hubs (owner, 27 Dec 2026: publish the
// 26 Jan drafts now). USD always; the hub's own currency beside it, marked "≈" when converted. A plan with no
// USD price is left out rather than guessed.
export function feeTable(plans, fx, localCurrency = "USD") {
  const rows = (Array.isArray(plans) ? plans : [])
    .filter((plan) => plan.billing_period === "monthly")
    .map((plan) => {
      const usd = displayPrice(plan.prices, "USD", fx);
      const local = localCurrency === "USD" ? null : displayPrice(plan.prices, localCurrency, fx);
      const perWeek = Number(plan.classes_per_week), minutes = Number(plan.duration_min);
      return {
        id: plan.id,
        name: plan.name,
        lessons: perWeek > 0 && minutes > 0 ? `${perWeek} a week, ${minutes} min` : "Live one-to-one",
        usd: usd && Number.isFinite(usd.amount_minor) ? formatMoney(usd.amount_minor, "USD") : null,
        local: local ? `${local.approximate ? "≈ " : ""}${formatMoney(local.amount_minor, localCurrency)}` : null,
        trial: isTrialEligible(plan),
        sort: usd?.amount_minor ?? Infinity,
      };
    })
    .filter((row) => row.usd)
    .sort((a, b) => a.sort - b.sort);
  return { localCurrency: localCurrency === "USD" ? null : localCurrency, approximate: rows.some((row) => row.local?.startsWith("≈")), rows };
}
