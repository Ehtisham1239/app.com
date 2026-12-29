---
title: The trial form, and the buttons that float around it
type: subsystem
created: 2026-12-28
updated: 2026-12-29
sources:
  - code: src/components/site/quick-trial-form.jsx
  - code: src/lib/trial-notes.js
  - code: src/components/site/trial-intro.jsx
  - code: src/app/(site)/free-trial/page.jsx
  - code: src/app/(site)/teachers/[slug]/page.jsx
  - code: src/components/site/use-quiet-chat.js
  - code: src/components/site/whatsapp-float.jsx
  - code: src/components/site/reviews-button.jsx
verified_at: 9ca58ff
---

# The trial form, and the buttons that float around it

`/free-trial` is one cached page. The form is in its HTML; `AddressReader` fills in what the address carries once the browser runs.
On phones the form starts right under the page heading, and its own heading is hidden because it would say the same again.

| In the address | What it does |
| --- | --- |
| `?course=<id>` or `?course=hifz-quran` | chooses the course, by its number or by its short name |
| `?plan=<id>` | names the package above the questions and in the first line of the notes |
| `?teacher=<slug>` | names the teacher above the questions and in the notes; the teacher pages link this way |
| `?country=`, `?city=`, `?timezone=` | choose the country, the city and the zone |

A teacher is named only when the slug belongs to a teacher on the site, so an address cannot put its own words on the page.

## What goes into the notes

`trialNotes` writes them in a fixed order: package, teacher asked for, the visitor's own words, lesson preferences, teacher preference.
The database keeps 2,000 characters.

- The admissions email and the admin panel show all of it.
- The CRM takes only the package, from the first line, as a tag ([[lead-sync]]). A teacher's name or a visitor's note does not reach it.

> ⚠️ Until 28 December 2026 eight teacher pages and six articles asked visitors to write something "in the notes of the trial form".
> The form had no such box. Look at the form before a text names one of its fields.

## What floats on the screen

| Button | Where | Why it looks as it does |
| --- | --- | --- |
| Reviews (`reviews-button.jsx`) | bottom left | a star; it was a speech bubble like the two on the right |
| WhatsApp (`whatsapp-float.jsx`) | bottom right | carries the word on every screen; hidden on `/free-trial` and `/contact`, which have their own link |
| Chat launcher (Hatchium, `#nf-bubble`) | bottom right, below WhatsApp | not our code |

On phones the launcher lay on the fields and on the send button. `useQuietChat` marks the page while a form is on the screen, and
`globals.css` hides the launcher for that time.

> ⚠️ The rule depends on the launcher's id. If Hatchium renames it, nothing fails; the button simply covers the form again.
