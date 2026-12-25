import { Fragment } from "react";
import { preload } from "react-dom";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { SEARCH_INTENTS } from "@/lib/search-intent";
import { Check } from "@/components/site/icons";

// Surah Al-Alaq 96:1, split into words for the arrival animation. The spaces stay between the words: a space at the end of an
// inline block is dropped, and the ayah would read as one word.
const AL_ALAQ_1 = "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ";
// Surah Al-Falaq as a teacher marks it for a lesson (scripts/lesson-plates). It stands beside the words on wide screens and
// follows them on narrow ones.
const HERO_SIZES = "(max-width: 471px) calc(100vw - 48px), (min-width: 768px) and (max-width: 1023px) calc(45vw - 61px), 424px";
const HERO_AVIF = "/images/plates/falaq-page-v1-320.avif 320w, /images/plates/falaq-page-v1-440.avif 440w, /images/plates/falaq-page-v1-640.avif 640w, /images/plates/falaq-page-v1-960.avif 960w";
const HERO_WEBP = "/images/plates/falaq-page-v1-320.webp 320w, /images/plates/falaq-page-v1-440.webp 440w, /images/plates/falaq-page-v1-640.webp 640w, /images/plates/falaq-page-v1-960.webp 960w";
const DEFAULT_HERO = {
  title: "Learn the Quran online with live one-to-one classes",
  subtitle: "Live Quran lessons for children and adults. Choose your course and a time that suits your family.",
  primary_label: "Register for free", secondary_label: "Explore courses", badges: [],
};
export function HomeHero({ hero }) {
  preload("/images/plates/falaq-page-v1-440.avif", {
    as: "image",
    type: "image/avif",
    imageSrcSet: HERO_AVIF,
    imageSizes: HERO_SIZES,
    media: "(min-width: 1024px)",
    fetchPriority: "high",
  });
  const h = { ...DEFAULT_HERO, ...(hero && typeof hero === "object" ? hero : {}) };
  const title = typeof h.title === "string" && h.title.trim() ? h.title : DEFAULT_HERO.title;
  const badges = (Array.isArray(h.badges) ? h.badges : []).filter(Boolean).slice(0, 4);
  return (
    <section className="home-hero" aria-labelledby="home-title">
      <div className="hero-layout page-wrap grid items-center gap-9 py-9 sm:py-12 md:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:py-14">
        <div className="hero-copy">
          <h1 id="home-title" className="max-w-2xl font-bold text-mushaf-900">{title.split(/(one-to-one)/i).map((part, i) => (
            i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part
          ))}</h1>
          {h.subtitle && <p className="hero-intro mt-5 max-w-xl text-[1.1rem] leading-relaxed text-ink-soft">{h.subtitle.length > 150 ? SEARCH_INTENTS["/"].intro : h.subtitle}</p>}
          <div className="hero-actions mt-7 grid gap-3 sm:flex sm:flex-wrap">
            <Link href="/free-trial" className="btn btn-primary btn-lg" data-oqc-cta="home_hero_primary">{h.primary_label || "Register for free"}</Link>
            <Link href="/courses" className="btn btn-outline btn-lg">{h.secondary_label || "Explore courses"}</Link>
          </div>
          {badges.length > 0 && <ul className="hero-proof mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[0.95rem] text-ink-soft" aria-label="About the free trial">
            {badges.map((badge) => <li className="flex items-center gap-2" key={badge}><Check className="size-4 text-leaf-700" strokeWidth={3} aria-hidden="true" />{badge}</li>)}
          </ul>}
          <blockquote className="hero-verse verse-card mt-7 w-fit max-w-full border-s-2 border-gold-400 ps-4">
            <p lang="ar" dir="rtl" className="arabic verse-ar text-left text-[1.8rem] text-mushaf-900 sm:text-[2.15rem]">{AL_ALAQ_1.split(" ").map((word, i) => <Fragment key={word}>{i > 0 && " "}<span className="verse-word" style={{ "--i": i }}>{word}</span></Fragment>)}</p>
            <p className="verse-en text-[0.95rem] leading-relaxed text-ink-soft">“Recite in the name of your Lord who created” <span className="whitespace-nowrap font-semibold text-leaf-800">Qur’an 96:1</span></p>
          </blockquote>
        </div>

        <figure className="hero-page mx-auto w-full max-w-[440px]">
          <picture data-hero-visual className="block">
            <source type="image/avif" srcSet={HERO_AVIF} sizes={HERO_SIZES} />
            <img src="/images/plates/falaq-page-v1-440.webp" srcSet={HERO_WEBP} alt="Surah Al-Falaq on a page edged in green and gold, with letters coloured by Tajweed rule and three handwritten notes: echo, clear noon and hide the noon" width={440} height={480} sizes={HERO_SIZES} loading="eager" fetchPriority="high" decoding="async" className="aspect-[11/12] w-full" />
          </picture>
          <figcaption>Surah Al-Falaq, marked for a Tajweed lesson</figcaption>
        </figure>
      </div>
    </section>
  );
}
