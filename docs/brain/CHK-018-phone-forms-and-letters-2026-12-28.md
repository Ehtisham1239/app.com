---
id: CHK-018
type: checkpoint
date: 2026-12-28
---
# CHK-018 The trial form on phones, and a letter finder

Hub: [[000-OQC-SEO-Hub]] · how-to: [[trial-form]], [[letter-finder]], [[change-notices]] · previous: [[CHK-017-one-page-per-search-2026-12-28]]

The owner asked for the open issues to be fixed and for improvements where the site needs them. The site was used on a phone from a
teacher's page to the thank-you page, and what got in the way was repaired.

**Observed, and repaired**
- Eight teacher pages and six articles asked visitors to write in the notes of the trial form. There was no such box. It exists now, and
  a teacher's page hands the teacher's name to the form.
- Three round buttons with a speech bubble floated on every phone screen, and one lay on the form's send button. Reviews has a star,
  WhatsApp has its name, and the chat launcher steps aside while a form is on the screen.
- On phones a second heading stood between the page heading and the first question. It is gone there.
- An article opened with one and a half screens of links on a phone. Now the answer comes first and the course panel follows the text.
- Course pages said nothing about who teaches. The Quran courses name their teachers and show three reviews.
- The article feed was sorted by first publication, so search engines did not see a rewritten article in it.

**Implemented**
- A letter finder in the makharij guide: tap a letter, see its place in a drawing, a word from the Quran and its rules.
- Bing hears about changed pages every day instead of once a week, and Google through the feed hub (WebSub).
- `20261228200000_makharij_sections.sql` moves one exercise behind the chart, spells two letters as the other guides do and names the
  finder in the search description. It runs after the release.

**Checked**

| Check | Result |
| --- | --- |
| Trial form from a teacher's page, phone, save answered in the browser: teacher and notes are in the request | PASS |
| Trial form and contact form save in the database (rehearsal rolled back) | PASS |
| 29 letters: place as in the article's table, rules as in `tajweed.js`, words as in the published guide | PASS |
| No movement of the page while it loads; other articles do not load the finder | PASS |
| Main phrase of all 192 sitemap pages in title, heading and first lines | PASS |

**Released** on 28 December 2026 as #547 (`2d0e2ef`): the required checks, the production smoke test, the screen-size check and the
performance check passed. The migration ran afterwards; the three rows equal the tested copy by digest. On the live site the letters were
tapped on a phone and a desktop, the form was filled from a teacher's page (the save answered in the browser), and the chat launcher stayed
hidden over it. IndexNow answered 200 and the hub 204.

**Learned:** after the migration the feed and one page still showed the old text on the first visit. See the first warning in
[[change-notices]]; the scripts now wait for the new copy.

**Open**
- A visitor's notes and the teacher asked for reach the admissions email and the admin panel, not the CRM. A change there needs the
  owner's yes.
- **Unknown:** whether the hub makes Google fetch rewritten articles sooner. Compare the last crawl dates.

**Next action:** on 4 January 2027 inspect the older articles that Google had not indexed, and on 11 January the twelve guides of
[[CHK-016-reading-guides-2026-12-28]].
