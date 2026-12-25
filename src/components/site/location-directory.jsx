"use client";
import { cardTone } from "@/lib/card-presentation";
import { useDeferredValue, useMemo, useState } from "react";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { ArrowUpRight, Globe2, Search } from "@/components/site/icons";

const aliases = { 'united-kingdom': 'uk britain england scotland wales', 'united-states': 'usa us america', australia: 'aus' };
export function LocationDirectory({ countries }) {
  const [query, setQuery] = useState('');
  // INP (GA4 web vitals, 28 days to 3 Nov 2026: /locations averaged ~350 ms): the input updates
  // at once; the card grid re-renders from a deferred copy, and the search text per country is
  // built once instead of on every keystroke.
  const deferredQuery = useDeferredValue(query);
  const term = deferredQuery.trim().toLocaleLowerCase();
  const haystacks = useMemo(() => countries.map(country => `${country.name} ${aliases[country.slug] || ''} ${country.cities.map(city => city.name).join(' ')}`.toLocaleLowerCase()), [countries]);
  const matches = useMemo(() => countries.filter((country, index) => haystacks[index].includes(term)), [countries, haystacks, term]);
  return <>
    <div className="mb-8 max-w-xl">
      <label htmlFor="location-search" className="field-label">Find your country or city</label>
      <div className="relative"><Search className="pointer-events-none absolute left-4 top-3.5 size-5 text-leaf-700" aria-hidden="true" /><input id="location-search" type="search" className="input pl-12" value={query} onChange={event => setQuery(event.target.value)} placeholder="Try USA, Australia or Sydney" autoComplete="off" aria-describedby="location-results" /></div>
      <p id="location-results" role="status" className="mt-3 text-sm text-ink-soft">{matches.length} {matches.length === 1 ? 'country guide' : 'country guides'}{term ? ' found' : ''}</p>
      {term && <button type="button" className="mt-2 rounded-lg px-3 py-3 text-sm font-semibold text-leaf-700 underline" onClick={() => setQuery('')}>Clear search</button>}
    </div>
    {!matches.length ? <div className="surface p-8"><h2 className="text-xl">No matching location</h2><p className="mt-3 text-ink-soft">Try a country name or <Link className="font-semibold text-leaf-700 underline" href="/contact">ask us about classes in your time zone</Link>.</p></div> : <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{matches.map(country => <article data-card-tone={cardTone(country.slug)} className="location-country-card editorial-card card-tinted flex flex-col p-6" key={country.slug}>
      <div className="-mx-6 -mt-6 mb-5 flex items-center justify-between border-b border-leaf-100 bg-leaf-50 px-6 py-5"><span className="flex size-11 items-center justify-center rounded-2xl bg-white text-leaf-700"><Globe2 className="size-6" aria-hidden="true" /></span><span className="text-xs font-bold tracking-wider text-leaf-700">{country.currency} · ONLINE</span></div>
      {country.image && <Link href={country.path} aria-label={`View ${country.name} classes`} className="-mx-6 -mt-5 mb-5 block overflow-hidden border-b border-line"><picture>{country.image.avif?.length > 0 && <source type="image/avif" srcSet={country.image.avif.map(v => `${v.url} ${v.width}w`).join(", ")} sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 380px" />}<img data-oqc-image="" src={country.image.variants?.[0]?.url || country.image.src} srcSet={country.image.variants?.map(v => `${v.url} ${v.width}w`).join(", ")} alt={country.image.alt} width={country.image.width || 1200} height={country.image.height || 800} sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 380px" className="aspect-[3/2] w-full object-cover" loading="lazy" decoding="async" /></picture></Link>}
      <h2 className="text-xl"><Link href={country.path} className="hover:text-leaf-700">{country.name}</Link></h2>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{country.cities.map(city => city.name).join(' · ')}</p>
      {term && country.cities.filter(city => city.name.toLocaleLowerCase().includes(term)).map(city => <Link key={city.path} href={city.path} className="mt-3 block py-2 text-sm font-semibold text-leaf-700 underline">Classes in {city.name}</Link>)}
      <Link href={country.path} className="card-action mt-5">Explore {country.name} classes <span className="card-arrow"><ArrowUpRight className="size-4" aria-hidden="true" /></span></Link>
    </article>)}</div>}
  </>;
}
