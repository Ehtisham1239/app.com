-- Site QA follow-up (22 Dec 2026): one teacher profile stored its languages as a single
-- lower-case string ("English urdu and Hindi") and its headline with a trailing space.
-- Store each language as its own entry so the profile and filters read like the others.
update public.teachers
set languages = array['English', 'Urdu', 'Hindi'],
    headline = btrim(headline)
where slug = 'saba-urooj'
  and languages = array['English urdu and Hindi'];
