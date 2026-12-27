import { NavigationLink as Link } from "@/components/site/navigation-link";
import { Steps, TeacherCard, Testimonials } from "@/components/site/sections";

// Landing sections for a country hub (USA first): direct fee answer, how it works, learning
// paths, the public teachers, independent reviews and further reading. Content comes from the
// country's hub file; prices come from the live plans. Reviews: published CMS testimonials only
// (each one a real website review with recorded permission), plus a text link to Trustpilot,
// because a live Trustpilot display needs an official TrustBox or approved API. No rating schema.
export function CountryLanding({ hub, fee, teachers = [], trialHref, trustpilotProfile, testimonials = [] }) {
  if (!hub) return null;
  return (
    <>
      {fee && (
        <section aria-labelledby="hub-fee" className="rounded-lg bg-gold-50 p-6 sm:p-9">
          <h2 id="hub-fee" className="text-2xl sm:text-3xl">{fee.question}</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-ink">{fee.answer}</p>
          {fee.table?.rows.length > 0 && (
            <div className="mt-6 overflow-x-auto rounded-lg border border-gold-300 bg-white">
              <table className="w-full min-w-[34rem] text-left text-[0.95rem]">
                <caption className="sr-only">Monthly fees for each plan{fee.table.localCurrency ? ` in US dollars and ${fee.table.localCurrency}` : " in US dollars"}</caption>
                <thead className="bg-gold-50 text-mushaf-900">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">Plan</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Lessons</th>
                    {fee.table.localCurrency && <th scope="col" className="px-4 py-3 font-semibold">{fee.table.localCurrency} a month</th>}
                    <th scope="col" className="px-4 py-3 font-semibold">USD a month</th>
                    <th scope="col" className="px-4 py-3 font-semibold">3-day free trial</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {fee.table.rows.map((row) => (
                    <tr key={row.id}>
                      <th scope="row" className="px-4 py-3 font-semibold text-mushaf-900">{row.name}</th>
                      <td className="px-4 py-3 text-ink-soft">{row.lessons}</td>
                      {fee.table.localCurrency && <td className="px-4 py-3">{row.local ?? "Ask for a quote"}</td>}
                      <td className="px-4 py-3">{row.usd}</td>
                      <td className="px-4 py-3">{row.trial ? "Yes" : "No"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {fee.table?.approximate && <p className="mt-2 text-sm text-ink-soft">≈ converted from US dollars at the latest rate. The coordinator confirms the fee and payment currency before you enrol.</p>}
          <div className="mt-5 flex flex-wrap gap-3">
            <Link className="btn btn-primary" href={`/pricing?currency=${hub.currency || "USD"}`}>See all plans</Link>
            <Link className="btn btn-outline" href={trialHref}>Register for free</Link>
          </div>
        </section>
      )}

      <section aria-labelledby="hub-steps">
        <h2 id="hub-steps" className="mb-7 text-2xl sm:text-3xl">{hub.stepsHeading}</h2>
        <Steps steps={hub.steps} tone="light" />
      </section>

      {hub.paths?.length > 0 && <section aria-labelledby="hub-paths" className="rounded-lg bg-leaf-50 p-6 sm:p-9">
        <h2 id="hub-paths" className="text-2xl sm:text-3xl">{hub.pathsHeading}</h2>
        <div className="mt-7 grid gap-x-12 gap-y-7 sm:grid-cols-2">
          {hub.paths.map((path) => (
            <article key={path.href} className="border-t border-gold-400 pt-4">
              <h3 className="text-xl font-bold text-mushaf-900">{path.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{path.text}</p>
              <Link prefetch={false} className="mt-1 inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4" href={path.href}>{path.link}</Link>
            </article>
          ))}
        </div>
      </section>}

      {teachers.length > 0 && (
        <section aria-labelledby="hub-teachers">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="hub-teachers" className="text-2xl sm:text-3xl">Meet some of our teachers</h2>
              <p className="mt-2 max-w-2xl text-ink-soft">Each profile says what the teacher specialises in and which languages they teach in. If you would like one of them, or a female teacher, tell the coordinator; availability is confirmed before enrolment.</p>
            </div>
            <Link className="font-semibold text-leaf-700 underline underline-offset-4" href="/teachers">All teachers</Link>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {teachers.slice(0, 3).map((t) => <TeacherCard key={t.id} teacher={t} />)}
          </div>
        </section>
      )}

      <section aria-labelledby="hub-reviews" className="space-y-5">
        {testimonials.length > 0 && <>
          <h2 id="hub-reviews" className="text-2xl sm:text-3xl">What families say</h2>
          <Testimonials items={testimonials.slice(0, 3)} />
          <p className="text-[0.93rem] text-ink-soft">Reviews sent through our website and shown with the reviewer’s permission (first name only), unedited.</p>
        </>}
        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-gold-300 pt-6">
          <div className="max-w-2xl">
            {testimonials.length > 0 ? <h3 className="text-xl font-bold text-mushaf-900">Independent reviews</h3> : <h2 id="hub-reviews" className="text-2xl">Independent reviews</h2>}
            <p className="mt-2 text-ink-soft">You can also read our reviews on Trustpilot. If you already learn with us, an honest review of your own helps the next family choose.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a className="btn btn-outline" href={trustpilotProfile} target="_blank" rel="noopener noreferrer">Read reviews on Trustpilot</a>
            <Link className="btn btn-ghost" href="/reviews">Share your experience</Link>
          </div>
        </div>
      </section>

      <nav aria-labelledby="hub-reading">
        <h2 id="hub-reading" className="text-2xl sm:text-3xl">Further reading</h2>
        <ul className="mt-5 grid gap-x-10 sm:grid-cols-2">
          {hub.reading.map(({ label, href }) => (
            <li key={href}><Link href={href} className="flex min-h-11 items-center border-t border-line-strong py-2 font-semibold text-leaf-700">{label}</Link></li>
          ))}
        </ul>
      </nav>
    </>
  );
}
