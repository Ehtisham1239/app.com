---
title: How the site looks, and where its pictures come from
type: subsystem
created: 2026-12-25
updated: 2026-12-31
sources:
  - code: src/app/globals.css
  - code: src/lib/covers.js
  - code: src/lib/plates.js
  - code: src/components/site/chrome.jsx
  - code: src/components/site/breadcrumbs.jsx
  - code: src/components/site/footer.jsx
  - code: src/lib/footer-groups.js
  - code: src/components/site/sections.jsx
  - code: src/components/site/place-clock.jsx
  - code: src/components/site/hero.jsx
  - code: src/lib/review-topics.js
  - code: src/lib/teacher-courses.js
  - code: src/lib/place-search.js
  - code: public/usa-quran-classes/index.html
verified_at: 09b662a
---

# How the site looks, and where its pictures come from

The look comes from a Quran lesson: paper with a faint star lattice, a green writing board, gold rules and the
[[lesson-plates]]. The reasons are in [[ADR-007-drawn-look]].

| Part | Where |
| --- | --- |
| Board (inner heroes, prices, closing boxes): light cream and pale green since 26 Dec 2026 (owner), dark green before that for one day | `.board` in `globals.css`; `PageHero` takes `board`. White text classes inside a board or the footer are mapped to dark green in `globals.css` |
| Paper with the lattice | `.home-hero`, `.page-hero`; the pattern is `--lattice` |
| Lists and steps | a gold rule above each entry; `.step-mark` is an eight-pointed star and is only for real sequences |
| Cards that open a page | `.editorial-card` with a plate on top |
| Clocks on place pages | `PlaceClock`, set by `lessonClocks` in `src/lib/lesson-time.js` |

No small label stands above a page heading, apart from "Policy", "Blog" and an article's category. The words themselves are
covered in [[site-voice]].

## Breadcrumbs, header and footer

Every breadcrumb is `Breadcrumbs` in `src/components/site/breadcrumbs.jsx`, passed to `PageHero` as `breadcrumbs` and drawn above the
page heading. It names the same steps as the page's BreadcrumbList data. Until 31 Dec 2026 there were four looks, and the
breadcrumb stood above the heading, below it, or under the picture depending on the page.

The header has one link to the trial page, its "Register for free" button. A CMS menu entry for `/free-trial` is left out
(`src/app/(site)/layout.jsx`); one was added on 30 Dec 2026, showed the same link twice and broke onto a second line.

The footer has one kind of link per column: Courses, College, Learn, Free guides, Who we teach, Countries, Policies. They sit in a
grid (2 columns on phones, 3 on tablets, 4 on wide screens), so the headings of one row start at the same height.
`splitCompanyLinks` in `src/lib/footer-groups.js` sorts the CMS "company" menu by address: `/locations…` goes to Countries,
`/learn`, `/surahs`, `/glossary`, `/quran-study` and `/ramadan-2027…` go to Learn, the rest to College.

> ⚠️ Add a footer link to the CMS "company" menu or to the list in `layout.jsx`; its address decides the column. Do not stack two
> groups in one grid cell again: that is what made one column run far below the others.

## Which picture a page shows

`src/lib/covers.js` decides, and `site-data.js` applies it to every CMS row, so the page, the search preview, the structured
data and the sitemap always name the same picture.

1. A picture an editor uploaded.
2. Otherwise a plate: courses by address, articles by the words in their address, places by country.
3. Policies have none.

The scenes an image generator made in October 2026 (`/images/learning`, `/images/islamic`, `/images/blog-20261028`,
`media/regenerated/2026-10`) count as no picture. Their files stay on the server, because search engines and
old links still ask for them.

Several articles share a plate. The three cards under an article stand side by side, so `relatedArticles` in
`src/lib/article-resources.js` takes the next fitting article when the picture would come twice.

A teacher without a photograph is shown by the first letter of the name.

> ⚠️ Headings, buttons and cards in `globals.css` that sit outside a layer beat Tailwind classes. `.editorial-card:not(.board)`
> exists for that reason: without `:not` the featured price was white on white.

> ⚠️ `.swipe-row` needs `position: relative`. Text for screen readers is positioned, and without a positioned row it widened the
> phone home page to six screens.

> ⚠️ The verse in the home hero gets its colour from a background cut to the text. Keep the padding of `.verse-word` and the
> spaces between the words, or vowel marks vanish and the ayah reads as one word (`tests/hero-verse.test.mjs`).

> ⚠️ `/usa-quran-classes` and its thank-you page are plain HTML with their own styles inside. A change to the board or the
> lattice has to be made there too. The trial page also names the files of the clocks plate itself (since 29 Dec 2026): when `clock-usa` is
> redrawn under a new version, change the four addresses there. `tests/usa-landing.test.mjs` fails until that is done.

> ⚠️ The home page shows `site.hero.subtitle` only up to 150 characters; a longer text is replaced by the standard line.

## Reviews

Families can tap topics in the review form instead of writing. `splitReview` separates those words, and the page lists them as
"Liked most". Only what a family wrote is set as a quotation. A long review opens with its first sentences, and the rest is
one press away. Where a page shows only a few reviews (home, `/free-trial`, the Quran courses), `fullReviews` puts the ones written in
whole sentences first and keeps the CMS order otherwise.

A Quran course page also names the teachers whose profile lists the course (`courseTeachers` in `src/lib/teacher-courses.js`).
A teacher's profile shows the published outline of that teacher's own courses, so two profiles differ in more than the name. Nothing about a
person is added there: name, qualifications and experience come from the CMS alone.

The trial video has one page, `/trial-video`, with the player, its structured data, the three steps and four questions. Other pages show its
picture and lead there (`TrialVideoLink`).

## An article on a phone

The answer comes first. The contents list stands closed above the text, and the panel with courses and the trial follows the article.
Both used to stand before it, one and a half screens of links. On wide screens the panel is the right column. The makharij guide has
the [[letter-finder]] after its first paragraph. The floating buttons are described in [[trial-form]].

## The search on /locations

`placeSearch` looks through countries, cities and US states. Until 25 December 2026 it knew only countries, although the box
asked for a "country or city".

## The trial form on the US page

> ⚠️ A message under a field must not come or go while the mouse is down: the button moves and the browser sees no click. Until
> 25 December 2026 the first press on "Request my free trial" was lost after a parent corrected the last missing answer.
> Flagged answers are now checked while typing, and the check on leaving a field waits 350 ms.
