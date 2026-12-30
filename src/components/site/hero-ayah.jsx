import { heroAyahFor } from "@/lib/hero-ayat";
import { verseUrl } from "@/lib/source-links";

// A short verse in each page hero (19 Nov 2026). Server-rendered, no script; the colour layer
// is aria-hidden and the hover/loop effects are opacity and transform only.
// On articles, guides and courses the reference opens the verse on Quran.com. Pages with a form or prices keep plain text.
const READING_PAGES = /^\/(?:blog|learn|courses)\/./;

/** `verse` is for a page about one surah, which opens with the first words of that surah. */
export function HeroAyah({ path, verse }) {
  const ayah = verse || heroAyahFor(path);
  const [surah, first, last] = ayah.ref.split(/[:\u2013]/).map(Number);
  const reference = `Qur’an ${ayah.ref}`;
  return (
    <figure className="hero-ayah">
      <blockquote>
        <p lang="ar" dir="rtl" className="hero-ayah-ar">
          <span className="hero-ayah-ink">{ayah.ar}</span>
          <span className="hero-ayah-glow" aria-hidden="true">{ayah.ar}</span>
        </p>
      </blockquote>
      <figcaption className="hero-ayah-meaning">“{ayah.en}” <cite>{READING_PAGES.test(path) ? <a href={verseUrl(surah, first, last)} target="_blank" rel="noopener noreferrer" className="source-link">{reference}</a> : reference}{ayah.part ? " (part)" : ""}</cite></figcaption>
    </figure>
  );
}
