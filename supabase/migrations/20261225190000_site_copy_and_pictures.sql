-- Owner, 25 Dec 2026: the site should look and read less like AI. The home page texts say what happens in a lesson, the
-- generated pictures of three courses and one teacher go (the site draws a lesson plate, or the teacher's initial, in their
-- place), and two policies describe the pictures and the measuring as they are now.
-- Every change applies only while the old value is still there, so nothing an editor has changed since is overwritten.

update public.settings set value = jsonb_set(value, '{tagline}', to_jsonb('Live one-to-one Quran lessons for children and adults, wherever you live.'::text))
where key = 'site.identity' and value->>'tagline' = 'Unlock the wisdom of the Quran with our online Quran college. Explore, learn, and grow with us.';

update public.settings set value = (value - 'eyebrow') || jsonb_build_object(
  'subtitle', 'One teacher, one learner. Start with the Arabic letters, read with Tajweed or begin memorising, at an hour that suits your family.',
  'badges', jsonb_build_array('3-day free trial on eligible plans', 'No card needed on eligible plans'))
where key = 'site.hero' and value->>'subtitle' like 'Personal Quran lessons for children and adults, including Noorani Qaida, Tajweed, Hifz and Arabic. Explore the right course%';

update public.settings set value = jsonb_build_array(
  jsonb_build_object('title', 'Send the trial form', 'text', 'Tell us the learner’s level, your city and the times that suit you.'),
  jsonb_build_object('title', 'Meet a teacher', 'text', 'Admissions agrees a time with you and sends the class link. Every plan except the Weekend plan starts with 3 days of free classes, and no card is needed.'),
  jsonb_build_object('title', 'Pick a plan', 'text', 'Choose the days and the number of lessons a week. You can cancel at any time.'))
where key = 'site.steps' and value->0->>'text' = 'Our admissions team reviews your request and contacts you to discuss teacher availability and suitable trial times.';

update public.settings set value = jsonb_build_array(
  jsonb_build_object('title', 'Ask for a female teacher', 'text', 'Say so on the trial form and Admissions will tell you who is free at your hour.'),
  jsonb_build_object('title', 'Lessons in English or Arabic', 'text', 'Some teachers also teach in Urdu. Ask which language your teacher explains in.'),
  jsonb_build_object('title', 'Nothing to buy', 'text', 'The Qaida or the mushaf is on the screen, and the teacher shares PDF copies for practice.'),
  jsonb_build_object('title', 'When plans change', 'text', 'Tell us at least 4 hours before a class and we arrange a make-up class within 30 days.'),
  jsonb_build_object('title', 'Brothers and sisters', 'text', 'Each additional child gets 15% off the monthly fee.'),
  jsonb_build_object('title', 'A certificate at the end', 'text', 'Students receive one after completing a course and its final assessment.'))
where key = 'site.benefits' and value->0->>'text' = 'Compare published monthly packages by lesson frequency and duration before enrolling.';

-- The strip of "numbers" is no longer part of the home page.
update public.settings set value = '[]'::jsonb
where key = 'site.stats' and value @> '[{"label": "Class slots", "value": "AM & PM"}]'::jsonb;

-- The temporary styles of 17 Nov 2026 are part of globals.css now.
update public.settings set value = jsonb_set(value, '{head_code}', '""'::jsonb)
where key = 'site.head_code' and value->>'head_code' like '<!-- Temporary live design fixes (17 Nov 2026)%' and value->>'head_code' like '%</script>';

update public.courses set cover_url = null, cover_alt = ''
where slug in ('noorani-qaida', 'quran-nazara', 'hifz-quran') and cover_url like '%/media/uploads/2026/10/exec-%';

update public.teachers set photo_url = null
where slug = 'aisha' and photo_url like '%/media/regenerated/2026-10/blog-adult-beginner-r2-1200.webp';

update public.pages set body_html = replace(replace(replace(body_html,
  'Illustrations on the website are AI-generated scenes of online learning. They do not show documented students, teachers or premises.',
  'The pictures on our pages are lesson plates drawn for this website: Quran text, Arabic letters, clocks and handwritten notes like the ones a teacher leaves after a lesson. They are examples, not a record of a real student’s work.'),
  'shows their first name only, and keeps their words unedited.',
  'shows their first name only, and keeps their words unedited. Topics they tapped in the form instead of writing are listed as what they liked.'),
  'Last updated: 3 November 2026', 'Last updated: 25 December 2026')
where slug = 'editorial-standards' and body_html like '%AI-generated scenes of online learning%';

update public.pages set body_html = replace(body_html, 'Last updated: 16 November 2026', 'Last updated: 25 December 2026')
where slug = 'privacy-policy' and body_html like '%Last updated: 16 November 2026%';

-- The last generated scene inside an article becomes the notebook page the paragraph below it describes.
update public.blog_posts set body_html = replace(body_html,
  '<img src="/images/learning/translation-study-r2-800.webp" alt="Adult learner comparing study books and notes during an online Quran translation lesson" loading="lazy">',
  '<img src="/images/plates/tafseer-notebook-v1-800.webp" alt="A handwritten Tafseer note on Quran 112:2: the new word as-samad, its meaning with Ibn Kathir named as the source, and a question for the next lesson" width="800" height="533" loading="lazy">')
where slug = 'quran-translation-tafseer-beginners' and body_html like '%/images/learning/translation-study-r2-800.webp%';
