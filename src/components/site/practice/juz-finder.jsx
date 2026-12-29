"use client";
import { useState } from "react";
import { SURAHS, pagePlace, surahPlace } from "@/lib/practice/juz-finder";

/** Choose a surah or type a page. The one you touched last is answered. */
export function JuzFinder() {
  const [surah, setSurah] = useState("18"), [page, setPage] = useState(""), [by, setBy] = useState("surah");
  const place = by === "page" ? pagePlace(Number(page)) : surahPlace(Number(surah));
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block"><span className="field-label">Surah</span>
          <select className="select" value={surah} onChange={(event) => { setSurah(event.target.value); setBy("surah"); }}>
            {SURAHS.map(([name], i) => <option key={name} value={i + 1}>{i + 1}. {name}</option>)}
          </select>
        </label>
        <label className="block"><span className="field-label">Or a page, from 1 to 604</span>
          <input className="input" type="text" inputMode="numeric" autoComplete="off" maxLength={3} value={page} placeholder="For example 255" onChange={(event) => { const next = event.target.value.replace(/\D/g, ""); setPage(next); setBy(next ? "page" : "surah"); }} />
        </label>
      </div>
      <p className="mt-4 min-h-[3.6rem] text-[1.1rem] leading-relaxed text-mushaf-900" aria-live="polite">{place ? <><strong>Juz {place.juz}.</strong> {place.text}</> : "Type a page from 1 to 604."}</p>
      <p className="mt-2 text-[0.95rem] text-ink-soft">For the Madinah print with 604 pages. Copies with another layout have other page numbers; the juz of a surah is the same in all of them.</p>
    </>
  );
}
