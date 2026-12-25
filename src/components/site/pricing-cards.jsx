import { isTrialEligible } from "@/lib/trial-eligibility";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { clsx } from "clsx";
import { Check } from "@/components/site/icons";
import { formatMoney } from "@/lib/format";
import { displayPrice } from "@/lib/fx";

const PERIOD = { monthly: "a month", quarterly: "a quarter", yearly: "a year", one_time: "once" };

function mainPrice(prices, currency) {
  const list = Array.isArray(prices) ? prices : [];
  if (currency) return list.find((p) => p.currency === currency) ?? null;
  return list.find((p) => p.currency === "USD") ?? list[0] ?? null;
}
const weekly = (plan) => (plan.classes_per_week ? `${plan.classes_per_week} ${plan.classes_per_week === 1 ? "class" : "classes"} a week` : null);
const trialHref = (plan, currency) => `/free-trial?${new URLSearchParams({ plan: plan.id, ...(currency ? { currency } : {}) })}`;

export function PricingCards({ plans, currency, fx }) {
  const list = Array.isArray(plans) ? plans : [];
  if (!list.length) return null;
  const cols = list.length >= 4 ? "lg:grid-cols-4" : list.length === 3 ? "lg:grid-cols-3" : "lg:max-w-4xl lg:grid-cols-2";
  return (
    <div className={clsx("grid gap-5 sm:grid-cols-2", cols)}>
      {list.map((p) => {
        // An approved price in the chosen currency wins; otherwise show an approximate conversion.
        const price = mainPrice(p.prices, currency) ?? (currency ? displayPrice(p.prices, currency, fx) : null);
        const others = currency ? [] : (p.prices ?? []).filter((x) => x !== price);
        // The structured lesson count and length are shown once, above the list.
        const features = (Array.isArray(p.features) ? p.features : [])
          .filter((feature) => !p.classes_per_week || !/^\s*\d+\s+(?:classes?|lessons?|days?)\s+(?:a|per)\s+week[.!]?\s*$/i.test(feature))
          .slice(0, 12);
        const featured = Boolean(p.is_featured);
        return (
          <div key={p.id} data-featured={featured ? "true" : undefined} className={clsx("pricing-card editorial-card flex flex-col p-6", featured && "board")}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xl font-bold leading-tight text-mushaf-900">{p.name}</h3>
              {featured && <span className="rounded-full bg-gold-300 px-2.5 py-1 text-[0.82rem] font-semibold text-mushaf-950">Popular</span>}
            </div>
            {p.tagline && <p className="mt-1 leading-snug text-ink-soft">{p.tagline}</p>}
            <p className="mt-5 flex flex-wrap items-baseline gap-x-2">
              {price ? (
                <>
                  <span className="plan-price font-display text-[2.6rem] font-bold tabular-nums leading-none text-mushaf-900">{price.approximate && <span className="mr-1 text-[1.6rem]" title="Approximate">≈</span>}{formatMoney(price.amount_minor, price.currency)}</span>
                  <span className="text-ink-soft">{PERIOD[p.billing_period] ?? ""}</span>
                  {price.approximate && <span className="mt-1 basis-full text-[0.85rem] text-ink-soft">Approx. from {formatMoney(price.from.amount_minor, price.from.currency)} at the latest available exchange rate</span>}
                </>
              ) : (
                <span className="plan-price font-display text-[1.6rem] text-mushaf-900">{currency ? `Ask for the fee in ${currency}` : "Ask for the fee"}</span>
              )}
            </p>
            {others.length > 0 && <p className="mt-1.5 text-[0.85rem] text-ink-soft">or {others.map((o) => formatMoney(o.amount_minor, o.currency)).join(", ")}</p>}
            {(p.classes_per_week || p.duration_min) && <p className="mt-4 font-semibold text-ink">{[weekly(p), p.duration_min ? `${p.duration_min} minutes each` : null].filter(Boolean).join(", ")}</p>}
            {features.length > 0 ? (
              <ul className="mt-4 flex-1 space-y-2.5 text-[0.96rem] text-ink">
                {features.map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <Check className={clsx("mt-1 size-4 shrink-0", featured ? "text-gold-300" : "text-leaf-600")} strokeWidth={3} aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex-1" />
            )}
            <Link href={trialHref(p, currency)} className={clsx("btn mt-6 w-full", featured ? "btn-gold" : "btn-primary")}>
              {isTrialEligible(p) ? "Register for free" : "Enquire about this plan"}
            </Link>
          </div>
        );
      })}
    </div>
  );
}

// The home page shows the same packages as a price list, read across like a printed one.
export function PriceList({ plans }) {
  const list = Array.isArray(plans) ? plans : [];
  if (!list.length) return null;
  return (
    <ul className="border-b border-gold-300">
      {list.map((p) => {
        const price = mainPrice(p.prices);
        return (
          <li key={p.id} className="price-row">
            <div className="min-w-0">
              <h3 className="whitespace-nowrap text-[1.2rem] font-bold text-mushaf-900">{p.name}{p.is_featured && <span className="ml-2.5 rounded-full bg-gold-300 px-2.5 py-0.5 align-middle text-[0.82rem] font-semibold text-mushaf-950">Popular</span>}</h3>
              {p.tagline && <p className="text-ink-soft">{p.tagline}</p>}
            </div>
            <p className="font-display text-[1.7rem] font-bold tabular-nums leading-none text-mushaf-900 max-md:text-right">
              {price ? <>{formatMoney(price.amount_minor, price.currency)} <span className="font-sans text-[0.95rem] font-normal text-ink-soft">{PERIOD[p.billing_period] ?? ""}</span></> : <span className="text-lg">Ask for the fee</span>}
            </p>
            <p className="text-ink">{[weekly(p), p.duration_min ? `${p.duration_min} minutes each` : null].filter(Boolean).join(", ")}</p>
            <Link href={trialHref(p)} className="btn btn-outline max-md:justify-self-end" aria-label={`${isTrialEligible(p) ? "Register for free" : "Enquire"} with ${p.name}`}>{isTrialEligible(p) ? "Register for free" : "Enquire"}</Link>
          </li>
        );
      })}
    </ul>
  );
}
