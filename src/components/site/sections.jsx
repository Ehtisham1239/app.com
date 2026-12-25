import { ContentImage } from "@/components/site/content-image";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { clsx } from "clsx";
import { MessageCircle, Plus, Star } from "@/components/site/icons";
import { teacherInitial } from "@/components/site/teacher-initial";
import { reviewOpening, splitReview } from "@/lib/review-topics";
import { initials, truncate } from "@/lib/format";

// ---------------------------------------------------------------------------
// Benefits: facts a family asks about before starting
// ---------------------------------------------------------------------------
export function Benefits({ items }) {
  const list = (Array.isArray(items) ? items : []).filter((b) => b?.title);
  if (!list.length) return null;
  return (
    <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((b, i) => (
        <div key={`${b.title}-${i}`} className="border-t-2 border-gold-400 pt-4">
          <dt className="text-[1.12rem] font-bold leading-snug text-mushaf-900">{b.title}</dt>
          {b.text && <dd className="mt-1.5 leading-relaxed text-ink-soft">{b.text}</dd>}
        </div>
      ))}
    </dl>
  );
}

// ---------------------------------------------------------------------------
// Courses
// ---------------------------------------------------------------------------
export function CourseCard({ course }) {
  return (
    <Link href={`/courses/${course.slug}`} prefetch={false} className="course-card editorial-card flex h-full flex-col">
      <div className="course-visual">
        <ContentImage src={course.cover_url} alt={course.cover_alt} sizes="auto, (max-width: 639px) 84vw, (max-width: 1023px) 50vw, 400px" className="size-full object-cover" />
      </div>
      <div className="course-body">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <h3 className="course-title">{course.title}</h3>
          {course.arabic_title && <p lang="ar" dir="rtl" className="arabic text-lg text-leaf-700">{course.arabic_title}</p>}
        </div>
        {course.summary && <p className="course-summary">{truncate(course.summary, 160)}</p>}
        <p className="course-audience">{[course.level, course.age_group].filter(Boolean).join(". ")}</p>
      </div>
    </Link>
  );
}

// `swipe` turns the list into a horizontal, snap-scrolling row on phones only.
export function CoursesGrid({ courses, swipe = false }) {
  const list = Array.isArray(courses) ? courses : [];
  if (!list.length) {
    return <p className="surface p-10 text-center text-ink-soft">Our course list is being updated. Message us on WhatsApp to hear about current classes.</p>;
  }
  return (
    <>
      <div className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${swipe ? "swipe-row" : ""}`} {...(swipe ? { role: "region", "aria-label": "Courses", tabIndex: 0 } : {})}>
        {list.map((c) => (
          <CourseCard key={c.id ?? c.slug} course={c} />
        ))}
      </div>
      {swipe && <p className="mt-3 text-sm text-ink-soft sm:hidden" aria-hidden="true">Swipe to see all {list.length} courses</p>}
    </>
  );
}

// ---------------------------------------------------------------------------
// Call to action, on the writing board
// ---------------------------------------------------------------------------
export function CtaBand({ title, text, whatsappHref, primaryHref = "/free-trial", primaryLabel = "Register for free", ctaPlacement = "section_cta_primary" }) {
  return (
    <section className="page-wrap py-14 sm:py-16">
      <div className="board rounded-2xl px-6 py-10 sm:px-12 sm:py-14">
        <div className="max-w-2xl">
          <h2 className="text-balance text-[clamp(1.8rem,3.6vw,2.6rem)] text-white">{title}</h2>
          {text && <p className="mt-4 text-[1.06rem] leading-relaxed text-white/85">{text}</p>}
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={primaryHref} className="btn btn-gold btn-lg" data-oqc-cta={ctaPlacement}>{primaryLabel}</Link>
            {whatsappHref && (
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light btn-lg">
                <MessageCircle className="size-5" aria-hidden="true" /> WhatsApp us
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// FAQ accordion (native <details>, works without JavaScript)
// ---------------------------------------------------------------------------
export function FaqList({ faqs, defaultOpen = 0 }) {
  const list = Array.isArray(faqs) ? faqs : [];
  if (!list.length) return null;
  return (
    <div>
      {list.map((f, i) => (
        <details key={f.id ?? i} className="faq-card" open={i === defaultOpen}>
          <summary className="faq-toggle">
            <span className="text-[1.06rem] font-semibold leading-snug text-mushaf-900">{f.question}</span>
            <span className="faq-sign"><Plus className="size-5" aria-hidden="true" /></span>
          </summary>
          <div className="faq-answer">{f.answer}</div>
        </details>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Fees / packages
// ---------------------------------------------------------------------------
export { PricingCards } from "./pricing-cards";

// ---------------------------------------------------------------------------
// How it works
// ---------------------------------------------------------------------------
export function Steps({ steps, tone = "dark" }) {
  const list = (Array.isArray(steps) ? steps : []).filter((s) => s?.title);
  if (!list.length) return null;
  const dark = tone === "dark";
  return (
    <ol className={clsx("grid gap-9 md:gap-10", list.length === 2 ? "md:grid-cols-2" : list.length >= 4 ? "md:grid-cols-4" : "md:grid-cols-3")}>
      {list.map((s, i) => (
        <li key={`${s.title}-${i}`} className="flex gap-4 md:block">
          <span className="step-mark shrink-0" aria-hidden="true">{i + 1}</span>
          <div className="min-w-0 md:mt-4">
            <h3 className={clsx("text-[1.25rem] font-bold", dark ? "text-white" : "text-mushaf-900")}>{s.title}</h3>
            {s.text && <p className={clsx("mt-1.5 leading-relaxed", dark ? "text-white/85" : "text-ink-soft")}>{s.text}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

// ---------------------------------------------------------------------------
// Teachers
// ---------------------------------------------------------------------------
export function TeacherCard({ teacher: t }) {
  const gender = t.gender ? (t.gender === "female" ? "Female teacher" : "Male teacher") : null;
  const languages = (t.languages ?? []).slice(0, 4).join(", ");
  return (
    <Link href={`/teachers/${t.slug}`} prefetch={false} className="editorial-card teacher-profile-card flex h-full flex-col">
      <div className="teacher-profile-banner flex items-end gap-4 px-5 pt-5">
        <span className="teacher-profile-portrait grid size-24 shrink-0 place-items-center overflow-hidden bg-white font-display text-4xl font-bold text-leaf-700">
          {t.photo_url ? (
            <ContentImage src={t.photo_url} alt="" sizes="96px" className="block size-full object-cover object-[50%_30%]" />
          ) : <span aria-hidden="true">{teacherInitial(t.display_name)}</span>}
        </span>
        {gender && <span className="pb-3 text-[0.92rem] font-semibold text-mushaf-900">{gender}</span>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[1.15rem] font-bold text-mushaf-900">{t.display_name}</h3>
        {t.headline && <p className="mt-1 leading-snug text-ink-soft">{t.headline}</p>}
        <p className="mt-auto pt-4 text-[0.93rem] leading-relaxed text-ink-soft">
          {t.years_experience ? <span className="block">{t.years_experience}+ years of teaching</span> : null}
          {languages && <span className="block">{languages}</span>}
        </p>
      </div>
    </Link>
  );
}

// ---------------------------------------------------------------------------
// Testimonials
// ---------------------------------------------------------------------------
// Families can tap a few words in the form instead of writing. Those words are shown as what they liked, never as a quotation,
// and the reviews with sentences come first.
// `swipe` puts them in one row to swipe through on phones.
export function Testimonials({ items, swipe = false }) {
  const list = (Array.isArray(items) ? items : []).map((t) => ({ ...t, ...splitReview(t.quote) })).map((t) => ({ ...t, parts: reviewOpening(t.words) }));
  if (!list.length) return null;
  const ordered = [...list.filter((t) => t.words), ...list.filter((t) => !t.words)];
  return (
    <div className={swipe ? "review-columns swipe-row" : "review-columns"} {...(swipe ? { role: "region", "aria-label": "Reviews", tabIndex: 0 } : {})}>
      {ordered.map((t) => (
        <figure key={t.id ?? t.name} className="review-note">
          <figcaption className="flex items-center gap-3">
            {t.avatar_url ? (
              <ContentImage src={t.avatar_url} alt="" sizes="44px" className="size-11 rounded-full object-cover" />
            ) : (
              <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-mushaf-900 font-display font-semibold text-gold-300">{initials(t.name)}</span>
            )}
            <span>
              <span className="block font-semibold text-mushaf-900">{t.name}</span>
              <span className="block text-[0.9rem] text-ink-soft">{[t.relation, t.country].filter(Boolean).join(", ")}</span>
            </span>
          </figcaption>
          {t.rating ? (
            <p className="mt-4 flex gap-0.5 text-gold-500">
              <span className="sr-only">Rated {t.rating} out of 5</span>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={clsx("size-4", i < t.rating ? "fill-current" : "opacity-30")} aria-hidden="true" />
              ))}
            </p>
          ) : null}
          {t.words && (
            <blockquote className="mt-3 leading-relaxed text-ink">
              <p className="whitespace-pre-line">“{t.parts[0]}{t.parts[1] ? "" : "”"}</p>
              {t.parts[1] && (
                <details className="review-more">
                  <summary className="min-h-11 cursor-pointer pt-2 font-semibold text-leaf-700 underline underline-offset-4">Read the rest</summary>
                  <p className="mt-3 whitespace-pre-line">{t.parts[1]}”</p>
                </details>
              )}
            </blockquote>
          )}
          {t.topics.length > 0 && <p className="mt-3 text-ink-soft"><span className="font-semibold text-mushaf-900">{t.rating >= 4 ? "Liked most:" : "Wrote about:"}</span> {t.topics.map((topic) => topic.replace(/^(?!Tajweed|Hifz)./, (letter) => letter.toLowerCase())).join(", ")}</p>}
        </figure>
      ))}
    </div>
  );
}
