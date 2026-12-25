"use client";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { useState } from "react";
import { schedulePreview } from "@/lib/lesson-time";

export function LocationSchedule({ countryName, currency, places }) {
  const [citySlug, setCitySlug] = useState(places[0]?.slug || "");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("18:00");
  const place = places.find((p) => p.slug === citySlug) || places[0];
  const result = place && date ? schedulePreview(date, time, place.timezone) : null;
  const invalidSelection = Boolean(date && !result);
  const query = new URLSearchParams({ country: countryName, currency, ...(place ? { city: place.name } : {}), ...(result ? { lesson_date: date, lesson_time: time, lesson_timezone: place.timezone } : {}) });
  // Without a chosen date the form works the zone out from the city, so the link needs no extra parameter.
  return <section className="space-y-5 rounded-lg border border-gold-300 bg-cream p-6 sm:p-9" aria-labelledby="schedule-title">
    <h2 id="schedule-title" className="scroll-mt-24 text-2xl sm:text-3xl">Plan a lesson in your local time</h2>
    <p className="text-ink-soft">Choose your city, a date and an hour. We carry them over to the trial form, so Admissions can look for a teacher who is free then.</p>
    <div className="grid gap-5 sm:grid-cols-3"><div><label className="field-label" htmlFor="schedule-city">City for time zone</label><select className="select" id="schedule-city" value={citySlug} onChange={(e) => setCitySlug(e.target.value)}>{places.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}</select></div>
      <div><label className="field-label" htmlFor="schedule-date">Preferred lesson date</label><input id="schedule-date" className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} /></div>
      <div><label className="field-label" htmlFor="schedule-time">Preferred local time</label><input id="schedule-time" className="input" type="time" value={time} onChange={(e) => setTime(e.target.value)} /></div></div>
    <div aria-live="polite" className="space-y-2 text-[0.97rem] text-ink-soft"><p>Times are on the clock in {place?.name} (<strong>{place?.timezone?.replaceAll("_", " ")}</strong>). Any clock change on the date you choose is already counted.</p>
      {date && (result ? <><p>{place?.name}: <strong>{result.local}</strong></p><p>On the college’s clock: <strong>{result.comparison}</strong></p>{result.ambiguous && <p>The clocks go back that night, so this hour comes twice. Tell the coordinator which one you mean.</p>}</> : <p role="alert">Please choose a date and a time. If the clocks go forward that night, this hour is skipped; try one hour later.</p>)}</div>
    {invalidSelection ? <button type="button" className="btn btn-primary" disabled>Choose a valid lesson time</button> : <Link prefetch={false} className="btn btn-primary" href={`/free-trial?${query}`}>Continue to trial request</Link>}
  </section>;
}
