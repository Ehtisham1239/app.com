"use client";
import { useDeferredValue, useMemo, useState } from "react";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { Search } from "@/components/site/icons";
import { placeSearch } from "@/lib/place-search";

/** `markets` are the country cards; `places` is every country, city and US state with a page, which the search looks through. */
export function LocationDirectory({ markets, places }) {
  const [query, setQuery] = useState("");
  // INP (GA4 web vitals, 28 days to 3 Nov 2026: /locations averaged ~350 ms): the input updates
  // at once; the results re-render from a deferred copy, and the search text of each place is
  // built once instead of on every keystroke.
  const deferredQuery = useDeferredValue(query);
  const term = deferredQuery.trim();
  const search = useMemo(() => placeSearch(places), [places]);
  const matches = useMemo(() => search(term), [search, term]);
  return (
    <>
      <div className="max-w-xl">
        <label htmlFor="location-search" className="field-label">Find your country or city</label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-3.5 size-5 text-leaf-700" aria-hidden="true" />
          <input id="location-search" type="search" className="input pl-12" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try USA, Australia or Sydney" autoComplete="off" aria-describedby="location-results" />
        </div>
        <p id="location-results" role="status" className="mt-3 text-ink-soft">{term ? `${matches.length} ${matches.length === 1 ? "place" : "places"} found` : `Search ${places.length} countries, states and cities`}</p>
        {term && <button type="button" className="mt-1 min-h-11 font-semibold text-leaf-700 underline underline-offset-4" onClick={() => setQuery("")}>Clear search</button>}
      </div>
      {!term && (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {markets.map((country) => (
            <li key={country.path}>
              <Link href={country.path} className="location-country-card editorial-card flex h-full flex-col">
                <picture>
                  {country.image.avif?.length > 0 && <source type="image/avif" srcSet={country.image.avif.map((v) => `${v.url} ${v.width}w`).join(", ")} sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 380px" />}
                  <img data-oqc-image="" src={country.image.variants?.[0]?.url || country.image.src} srcSet={country.image.variants?.map((v) => `${v.url} ${v.width}w`).join(", ")} alt={country.image.alt} width={1200} height={800} sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 380px" className="aspect-[3/2] w-full object-cover" loading="lazy" decoding="async" />
                </picture>
                <div className="p-5">
                  <h2 className="font-sans text-xl font-bold tracking-normal text-mushaf-900">{country.name}</h2>
                  <p className="mt-1 text-ink-soft">{country.detail}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {term && matches.length === 0 && (
        <div className="mt-6 border-t border-gold-300 pt-6">
          <h2 className="text-xl">We have no page for that place</h2>
          <p className="mt-2 text-ink-soft">You can still join from there, because every lesson is online. <Link className="font-semibold text-leaf-700 underline underline-offset-4" href="/free-trial">Register for free</Link> and choose your country on the form, or <Link className="font-semibold text-leaf-700 underline underline-offset-4" href="/contact">ask us about lesson hours on your clock</Link>.</p>
        </div>
      )}
      {matches.length > 0 && (
        <ul className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {matches.slice(0, 30).map(({ name, country, path }) => (
            <li key={path} className="border-t border-line-strong"><Link href={path} prefetch={false} className="flex min-h-12 items-center font-semibold text-leaf-700">{`Classes in ${name}`}{country && <span className="ml-2 font-normal text-ink-soft">{country}</span>}</Link></li>
          ))}
        </ul>
      )}
    </>
  );
}
