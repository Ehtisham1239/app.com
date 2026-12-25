---
title: Academic subjects (school and college tuition)
type: subsystem
created: 2026-11-24
updated: 2026-12-25
sources:
  - code: src/lib/academic.js
  - code: src/lib/site-data.js
  - code: src/app/(site)/academic-subjects/page.jsx
  - code: src/lib/course-schema.js
  - code: src/app/sitemap.js
  - code: src/lib/admin/resources.js
  - code: src/app/(site)/courses/[slug]/page.jsx
  - code: src/components/site/trial-intro.jsx
  - code: src/components/site/quick-trial-form.jsx
  - code: src/app/(site)/free-trial/page.jsx
  - code: tests/academic-subjects.test.mjs
verified_at: fcfae20
---

# Academic subjects

Owner decision (24 Nov 2026, in chat): publish academic subjects (Mathematics, English, sciences and the
other school and college subjects). They are CMS courses with category `academic`, shown on
`/academic-subjects`, one line per subject: its name opens the subject page, **Book Now** opens the form (`/free-trial?course=<id>`). Quran
and Islamic courses are unchanged. Programming and exam-preparation categories were not approved and are
not published. Background: [[ai-admissions-audit-and-plan]].

## Add, hide or remove a subject
CMS → Courses → set **Category** to "Academic subject" and publish. Set the status to archived to take it
off the site (it disappears within about five minutes). The hub returns 404 when no academic subject is
published.

> ⚠️ Quran-facing pages (header menu, home, location pages, learn, CMS blocks, `/courses`, `llms.txt`) must
> call `getQuranCourses()`, never `getCourses()`. Otherwise academic subjects appear under "Quran courses"
> in the menu and on every location page. `tests/academic-subjects.test.mjs` pins this. The free-trial form
> and course detail pages deliberately use `getCourses()`.

> ⚠️ No fee, class length, schedule or free-trial claim is made for academic subjects: they have no
> approved price, tutors or trial rule on record. The course schema leaves out the 30-minute weekly
> schedule and the subscription offer for them, the hub page text is tested for prices and trial promises,
> and `/llms-full.txt` tells the chatbot never to promise a trial. Admissions confirms tutor, time, fee and
> trial eligibility.

> ⚠️ Subject detail pages are `noindex` and stay out of the sitemap; only the hub is indexed (the sitemap
> adds it once a subject is published). They are thin pages, and the Quran pages are the site's topical
> focus. Turn `seo_noindex` off for one subject only when it has real content and an approved offer.

> ⚠️ Academic pages use `ACADEMIC_HERO`, a drawn board with school work on it and no Quran text. The other
> plates show Quran text or letters ([[lesson-plates]]).

## Live state (24 Nov 2026)

The 17 subjects were inserted as published rows (slugs `<subject>-tuition`, sort order 100-116, `seo_noindex` true on detail pages) after the code deployed. The hub went live on its next revalidation. The duplicate course `quran-recitation` was archived the same day; its permanent redirect to `/courses/quran-nazara` stays in `next.config.mjs`, so old links still work and the sitemap no longer lists it.

> ⚠️ Right after a deploy, the hub's `<head>` can show the old 404 title and `noindex` for up to two 5-minute revalidation cycles while the body is already correct. It clears itself; check again before treating it as a bug.

> ⚠️ An academic course detail page must not render the global Quran FAQs (they answer "Is there a free trial? Yes, 3 days" and quote fees), the "before requesting a trial" family section, or the "Compare packages" link. `courses/[slug]/page.jsx` switches these off for `category = academic`; keep that when editing the page.

> ⚠️ `TrialPromises` leaves out the entry marked `trial: true` for a subject. It used to look for the entry by its title, so changing
> the words would have put the free trial back on the subject form.

> ⚠️ `/free-trial?course=<academic id>` must not show the "3-day free trial" heading, promise or button. The page passes the academic course list down; `TrialHeading`, `TrialPromises` and `QuickTrialForm` treat a selected academic subject like an ineligible plan and show "Subject request" wording instead (checked in a browser: academic, Quran and no-course cases). The page itself is cached, so the choice is read from the URL and the form's course field in the browser.

> ⚠️ Programming and exam-preparation subjects are not published (not approved). Do not add them without the owner's written approval.

## Not covered
Real booking and tutor availability (the availability tables are empty), pricing, programming and exam
courses. See the plan.

> ⚠️ Quran course JSON-LD carries an `AggregateOffer` built by `courseOffers()` from real published public monthly USD plan prices (never invented, never for academic subjects, never without price and currency: Semrush issue 45). `courseSchedule.repeatCount` is deliberately not set because classes per week vary by plan. Every JSON-LD `provider` needs `name` and `url`, not just an `@id`.

Each academic detail page links back to `/academic-subjects` ("All academic subjects") where Quran courses show "Compare packages".
