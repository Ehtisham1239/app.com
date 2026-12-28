-- 26 Dec 2026: the chart in the guide to makharij now has a drawing of the nose, mouth and throat beside the letters.
-- Run this after the release that carries the new picture. A cover an editor has chosen since stays.
update public.blog_posts set
  cover_url = '/images/plates/chart-makharij-v2-1200.webp',
  cover_alt = 'Makharij chart: a drawing of the nose, mouth, tongue and throat from the side, with the Arabic letters formed in the throat, on the tongue, with the lips, in the open mouth and in the nose'
where slug = 'makharij-explained-for-beginners' and cover_url = '/images/plates/chart-makharij-v1-1200.webp';
