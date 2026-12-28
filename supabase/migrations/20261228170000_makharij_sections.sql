-- 28 Dec 2026: the guide to makharij opens with the definition, then (from the site's code) the letters to tap, then the five areas and the
-- chart. The exercise with sin and sad stood before all of that; it now follows the letters that beginners confuse. No sentence is
-- rewritten: the section is moved, the introduction no longer announces it, and two letters are spelled as in the other guides
-- (meem, ṣad). Only the text of 28 December is changed; a later edit stays.
with article as (
  select id, body_html as body,
    strpos(body_html, '<h2>What to do when') as exercise,
    strpos(body_html, '<h2>The five main areas</h2>') as areas,
    strpos(body_html, '<h2>How to practise makharij</h2>') as practice
  from public.blog_posts
  where slug = 'makharij-explained-for-beginners' and md5(body_html) = '9cdce01a3eddf443f91034ec58fc0480'
)
update public.blog_posts p
set body_html = replace(replace(replace(
      substr(a.body, 1, a.exercise - 1) || E'\n' || substr(a.body, a.areas, a.practice - a.areas) || substr(a.body, a.exercise, a.areas - a.exercise) || substr(a.body, a.practice),
      'where each of your letters comes from, starting with one pair of similar sounds that beginners often confuse.</p>',
      'where each of your letters comes from.</p>'), ' mim', ' meem'), 'letters sad, sin', 'letters ṣad, sin')
from article a
where p.id = a.id and 0 < a.exercise and a.exercise < a.areas and a.areas < a.practice;

-- What the guide offers now, in the search result and on the article cards.
update public.blog_posts
set seo_description = 'What is makharij? Tap any Arabic letter to see where it is formed, with a chart of all 17 places, the letters beginners mix up and how to practise them.'
where slug = 'makharij-explained-for-beginners'
  and seo_description = 'What is makharij? The meaning of makhraj in Tajweed, the 17 articulation points in five areas, letters beginners mix up and how to practise them.';
update public.blog_posts
set excerpt = 'Where each Arabic letter is formed: tap a letter to see its place, then read the chart of all 17 points, the pairs beginners mix up and how to practise them.'
where slug = 'makharij-explained-for-beginners'
  and excerpt = 'A beginner''s guide to the makharij (points of articulation) of the Arabic letters: the five main areas, the letters in each, and how to practise.';

-- The same spelling in the guide to common mistakes, and the way to the letters from the practice pairs.
update public.blog_posts
set body_html = replace(body_html, 'Noon and mim with shadda', 'Noon and meem with shadda')
where slug = 'common-tajweed-mistakes' and strpos(body_html, 'Noon and mim with shadda') > 0;
update public.pages
set body_html = replace(replace(replace(body_html,
      'see <a href="/blog/makharij-explained-for-beginners">Makharij explained</a>.</p>',
      'see <a href="/blog/makharij-explained-for-beginners">Makharij explained</a>. On a screen you can <a href="/blog/makharij-explained-for-beginners#find-a-letter">tap a letter to see where it is formed</a>.</p>'),
      '(sad / sin)', '(ṣad / sin)'), '<td>sad is heavy (tafkhim), sin is light</td>', '<td>ṣad is heavy (tafkhim), sin is light</td>')
where slug = 'free-quran-learning-resources'
  and strpos(body_html, 'see <a href="/blog/makharij-explained-for-beginners">Makharij explained</a>.</p>') > 0;
