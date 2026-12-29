"use client";
import { useState, useSyncExternalStore } from "react";
import { GOALS, PACES, hifzTime, juzWords, revisionADay, span } from "@/lib/practice/hifz-time";

const month = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
const DAY = 86_400_000, never = () => () => {};
// The page is built before it is read, so the server leaves the month out.
const today = () => { const now = new Date(); return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / DAY; };

/** New lines a day, days a week, how much, and weeks without new lines: how long it takes and what there is to revise. */
export function HifzTime() {
  const [pace, setPace] = useState("5"), [days, setDays] = useState("5"), [juz, setJuz] = useState("30"), [off, setOff] = useState("8");
  const start = useSyncExternalStore(never, today, () => null);
  const goal = Number(juz), time = hifzTime({ lines: PACES.find(({ key }) => key === pace).lines, days: Number(days), juz: goal, weeksOff: Math.min(Number(off) || 0, 40) });
  const known = time && time.weeks > 60 ? time.knownAfterAYear : null, end = start === null || !time ? null : month.format(new Date((start + time.weeks * 7) * DAY));
  const rows = time && [
    [GOALS.find((entry) => entry.juz === goal).label.split(",")[0], `About ${span(time.weeks)}${end ? `. Begin now and you finish around ${end}` : ""}`],
    ...(goal > 1 ? [["One juz", `About ${span(time.juzInWeeks)} with new lines`]] : []),
    ...(known === null ? [] : [["After one year", `You know about ${juzWords(known)}`]]),
    [known === null ? "Afterwards" : "Revision by then", `About ${revisionADay(known ?? goal)} pages a day, if you recite all of it once a week`],
  ];
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block"><span className="field-label">New lines on a day</span>
          <select className="select" value={pace} onChange={(event) => setPace(event.target.value)}>{PACES.map(({ key, label }) => <option key={key} value={key}>{label}</option>)}</select></label>
        <label className="block"><span className="field-label">Days a week with new lines</span>
          <select className="select" value={days} onChange={(event) => setDays(event.target.value)}>{[1, 2, 3, 4, 5, 6, 7].map((n) => <option key={n} value={n}>{n}</option>)}</select></label>
        <label className="block"><span className="field-label">What you want to memorise</span>
          <select className="select" value={juz} onChange={(event) => setJuz(event.target.value)}>{GOALS.map(({ juz: n, label }) => <option key={n} value={n}>{label}</option>)}</select></label>
        <label className="block"><span className="field-label">Weeks a year without new lines</span>
          <input className="input" type="text" inputMode="numeric" autoComplete="off" maxLength={2} value={off} onChange={(event) => setOff(event.target.value.replace(/\D/g, ""))} /></label>
      </div>
      <div className="mt-4" aria-live="polite">
        <dl>{rows.map(([label, value]) => <div key={label} className="grid gap-x-6 border-t border-gold-300 py-2.5 sm:grid-cols-[13rem_minmax(0,1fr)]"><dt className="text-ink-soft">{label}</dt><dd className="font-semibold text-mushaf-900">{value}</dd></div>)}</dl>
      </div>
      <p className="mt-2 text-[0.95rem] text-ink-soft">Weeks without new lines are holidays, exams, illness, and the weeks in which you only revise. The table above counts none.</p>
    </>
  );
}
