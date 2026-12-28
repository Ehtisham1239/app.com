import { NavigationLink as Link } from "@/components/site/navigation-link";
import { QURAN_PATH } from "@/lib/key-facts";

// The facts a family asks first, as a labelled list (a <dl>), right under the page title.
export function KeyFacts({ facts, label = "At a glance" }) {
  if (!facts?.length) return null;
  return (
    <section aria-label={label} className="page-wrap pt-8">
      <dl className={`surface grid gap-x-8 gap-y-4 p-6 sm:grid-cols-2 ${facts.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
        {facts.map(([term, value, link]) => (
          <div key={term} className="min-w-0">
            <dt className="text-sm font-semibold text-mushaf-900">{term}</dt>
            <dd className="mt-0.5 text-ink-soft">{value}{link && <Link href={link.href} className="flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">{link.label}</Link>}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

// Where a Quran course sits: letters, then reading with Tajweed, then Hifz (the order /learn gives).
export function QuranPath({ current, courses }) {
  const steps = QURAN_PATH.map((slug) => courses.find((c) => c.slug === slug)).filter(Boolean);
  if (!steps.some((c) => c.slug === current) || steps.length < 2) return null;
  return (
    <nav aria-labelledby="quran-path" className="mt-10">
      <h2 id="quran-path" className="text-2xl">Where this course fits</h2>
      <p className="mt-3 max-w-3xl text-ink-soft">If the Arabic letters are new to you, start with Noorani Qaida. If you know them already, Quran reading with Tajweed is usually the next step, and Hifz comes after that.</p>
      <ol className="mt-4 grid gap-3 sm:grid-cols-3">
        {steps.map((course, index) => (
          <li key={course.slug} className="surface p-4">
            <span className="text-sm text-ink-soft">Step {index + 1}</span>
            {course.slug === current
              ? <p className="font-semibold text-mushaf-900" aria-current="step">{course.title} (this course)</p>
              : <Link href={`/courses/${course.slug}`} className="block font-semibold text-leaf-700 underline underline-offset-4">{course.title}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
