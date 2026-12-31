-- Repair published citations while preserving the editor's wording and other links.
UPDATE public.blog_posts
SET body_html = replace(body_html,
  'href="https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit"',
  CASE WHEN slug = 'how-to-fit-quran-learning-into-a-busy-work-and-family-schedule'
    THEN 'href="https://doi.org/10.1002/ejsp.674"'
    ELSE 'href="https://www.surrey.ac.uk/news/does-it-really-take-66-days-form-habit-we-asked-expert-dr-pippa-lally"'
  END)
WHERE locale = 'en'
  AND slug IN ('printable-weekly-quran-practice-planner', 'how-to-fit-quran-learning-into-a-busy-work-and-family-schedule', 'online-quran-classes-for-adults-usa', 'choosing-an-online-quran-learning-plan-for-your-personal-goals', 'family-quran-learning-weekly-routine')
  AND body_html LIKE '%href="https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit"%';

UPDATE public.blog_posts
SET body_html = replace(body_html,
  'href="https://www.bdadyslexia.org.uk/advice/employers/creating-a-dyslexia-friendly-workplace/dyslexia-friendly-style-guide"',
  'href="https://cdn.bdadyslexia.org.uk/uploads/documents/Advice/style-guide/BDA-Style-Guide-2023.pdf"')
WHERE locale = 'en' AND slug = 'online-quran-lesson-setup-accessibility'
  AND body_html LIKE '%href="https://www.bdadyslexia.org.uk/advice/employers/creating-a-dyslexia-friendly-workplace/dyslexia-friendly-style-guide"%';
