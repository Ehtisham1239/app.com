"use client";
import { useState, useSyncExternalStore } from "react";
import { duration, readingTime } from "@/lib/practice/reading-time";

const number = (text) => Number(String(text).replace(",", ".")) || 0;
const DAY = 86_400_000, longDate = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" });
// The reader's own calendar day as a number. The page is built hours before it is read, so the server leaves the date out.
const day = () => { const now = new Date(); return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / DAY; }, never = () => () => {};

/** Minutes for a page or for Surah Al-Mulk, and minutes a day: how many hours and days the Quran takes. */
export function ReadingTime() {
  const [measure, setMeasure] = useState("page"), [minutes, setMinutes] = useState("2"), [daily, setDaily] = useState("20");
  const today = useSyncExternalStore(never, day, () => null);
  const time = readingTime(Math.min(number(minutes), 240), measure, Math.min(number(daily), 1440));
  const last = today !== null && time?.days && time.days < 4000 ? longDate.format(new Date((today + time.days - 1) * DAY)) : null;
  const rows = time && [
    ["The whole Quran", `About ${duration(time.whole)}`],
    ["One juz", `About ${duration(time.juz)}`],
    ...(time.days ? [[`At ${number(daily)} minutes a day`, `${time.days} ${time.days === 1 ? "day" : "days"}${last ? `. Start today and you finish on ${last}` : ""}`]] : []),
    ["To finish in 30 days", `Read ${duration(time.inAMonth)} a day`],
  ];
  return (
    <>
      <fieldset>
        <legend className="field-label">I timed myself on</legend>
        <div className="flex flex-wrap gap-x-6 gap-y-1">
          {[["page", "one page"], ["mulk", "Surah Al-Mulk"]].map(([key, label]) => <label key={key} className="inline-flex min-h-11 items-center gap-2 text-ink"><input type="radio" name="reading-measure" className="size-5 accent-leaf-700" checked={measure === key} onChange={() => { setMeasure(key); setMinutes(key === "page" ? "2" : "5"); }} />{label}</label>)}
        </div>
      </fieldset>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        <label className="block"><span className="field-label">Minutes it took me</span><input className="input" type="text" inputMode="decimal" autoComplete="off" maxLength={5} value={minutes} onChange={(event) => setMinutes(event.target.value.replace(/[^\d.,]/g, ""))} /></label>
        <label className="block"><span className="field-label">Minutes I can read each day</span><input className="input" type="text" inputMode="numeric" autoComplete="off" maxLength={4} value={daily} onChange={(event) => setDaily(event.target.value.replace(/\D/g, ""))} /></label>
      </div>
      <div className="mt-4" aria-live="polite">
        {rows ? <dl>{rows.map(([label, value]) => <div key={label} className="grid gap-x-6 border-t border-gold-300 py-2.5 sm:grid-cols-[13rem_minmax(0,1fr)]"><dt className="text-ink-soft">{label}</dt><dd className="font-semibold text-mushaf-900">{value}</dd></div>)}</dl> : <p className="text-ink">Type how many minutes it took you.</p>}
      </div>
    </>
  );
}
