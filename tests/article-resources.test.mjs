import test from 'node:test';
import assert from 'node:assert/strict';
import { relatedArticles, articleResources } from '../src/lib/article-resources.js';

test('related reading prefers the same learning task over a broad category and excludes the current article', () => {
  const current = { slug: 'importance-of-reciting-quran-with-tajweed', category: 'General' };
  const sameTask = { slug: 'tajweed-practice-with-feedback', category: 'Recitation' };
  const broad = { slug: 'other', category: 'General' };
  assert.deepEqual(relatedArticles(current, [current, broad, sameTask], 1), [sameTask]);
  assert.deepEqual(relatedArticles(current, []), []);
});

test('new CMS articles receive a useful fallback without fabricated article or course URLs', () => {
  const resources = articleResources({ slug: 'new-editorial-post' });
  assert.ok(resources.links.every(link => ['/learn', '/courses'].includes(link.href)));
  assert.equal(relatedArticles({ slug: 'new' }, [{ slug: 'a' }, { slug: 'b' }], 1).length, 1);
});

test('articles on the rules and on Hifz lead to the surahs, on letters and words to the glossary, for learners to practice at home', () => {
  const hrefs = slug => articleResources({ slug }).links.map(link => link.href);
  for (const slug of ['ikhfa-letters', 'hafiz-meaning']) assert.deepEqual([hrefs(slug).length, hrefs(slug)[2]], [3, '/surahs'], slug);
  for (const slug of ['arabic-harakat', 'arabic-for-quran-readers']) assert.deepEqual([hrefs(slug).length, hrefs(slug)[2]], [3, '/glossary'], slug);
  for (const slug of ['returning-to-quran-study-adults', 'can-i-learn-quran-by-myself', 'quran-study-for-new-muslims']) assert.deepEqual([hrefs(slug).length, hrefs(slug)[2]], [3, '/quran-study'], slug);
  assert.equal(hrefs('choose-online-quran-classes-kids').length, 2);
});

test('Canada and UAE planning guides share the international scheduling resources with the USA and Australia guides', () => {
  const australia = articleResources({ slug: 'quran-lessons-australia-time-zones' });
  for (const slug of ['online-quran-lessons-canada-time-zones', 'online-quran-lessons-uae-families']) assert.deepEqual(articleResources({ slug }), australia, slug);
  assert.deepEqual(australia.links.map(link => link.href), ['/locations', '/pricing']);
});

test('the USA fee comparison and the starting-age guide get their own topic resources, not the generic fallback', () => {
  const international = articleResources({ slug: 'quran-lessons-australia-time-zones' });
  assert.deepEqual(articleResources({ slug: 'online-quran-class-fees-usa-comparison' }), international);
  assert.deepEqual(articleResources({ slug: 'what-age-start-online-quran-classes' }), articleResources({ slug: 'choose-online-quran-classes-kids' }));
});

test('related articles give every post at least one inbound link and stay deterministic (19 Nov 2026)', async () => {
  const { relatedArticles } = await import('../src/lib/article-resources.js');
  const mk = (slug, category, tags) => ({ slug, category, tags });
  const posts = [
    mk('is-my-child-ready-for-hifz', 'Hifz', ['Hifz']), mk('how-long-does-hifz-take-online', 'Hifz', ['Hifz']),
    mk('sabaq-sabqi-manzil-explained', 'Hifz', ['Hifz']), mk('memorization-techniques-for-beginners', 'Hifz', ['Hifz']),
    mk('hifz-revision-with-school', 'Recitation & revision', ['Hifz']), mk('tajweed-rules-for-beginners', 'Tajweed', ['Tajweed']),
    mk('common-tajweed-mistakes', 'Tajweed', ['Tajweed']), mk('makharij-explained-for-beginners', 'Tajweed', ['Tajweed']),
    mk('tajweed-practice-with-feedback', 'Recitation & revision', ['Tajweed']),
  ];
  const inbound = new Map(posts.map(p => [p.slug, 0]));
  for (const p of posts) {
    const picks = relatedArticles(p, posts);
    assert.equal(picks.length, 3);
    assert.ok(!picks.some(x => x.slug === p.slug));
    assert.deepEqual(relatedArticles(p, posts).map(x => x.slug), picks.map(x => x.slug), 'same result every render');
    picks.forEach(x => inbound.set(x.slug, inbound.get(x.slug) + 1));
  }
  for (const [slug, n] of inbound) assert.ok(n >= 1, slug + ' gets at least one related link');
  assert.ok(relatedArticles(posts[0], posts).every(x => /hifz|memoriz|sabaq/.test(x.slug)), 'stays on topic');
});

test('an article about one country leads to its own country before another one (25 Dec 2026)', () => {
  const mk = (slug, country) => ({ slug, category: 'Parents & children', tags: country ? ['Children', country] : ['Children'] });
  const canada = mk('online-quran-classes-for-kids-canada', 'Canada'), general = mk('parent-teacher-quran-progress-review');
  const australia = mk('online-quran-classes-for-teenagers-in-australia', 'Australia'), own = mk('canadian-guide', 'Canada');
  assert.deepEqual(relatedArticles(canada, [australia, canada, general], 1), [general]);
  assert.deepEqual(relatedArticles(canada, [australia, canada, own], 1), [own]);
  assert.deepEqual(relatedArticles(general, [canada, general], 1), [canada], 'a general article may still lead to a country');
});

test('the cards under an article do not show the same picture twice while another good one exists (26 Dec 2026)', () => {
  const mk = (slug, cover_url) => ({ slug, category: 'Hifz', tags: ['Hifz'], cover_url });
  const [current, a, b, c] = [mk('a-current', '/x.webp'), mk('b-one', '/lines.webp'), mk('c-two', '/lines.webp'), mk('d-three', '/amma.webp')];
  assert.deepEqual(relatedArticles(current, [current, a, b, c], 2), [a, c]);
  assert.deepEqual(relatedArticles(current, [current, a, b], 2), [a, b], 'with no other choice the same picture may repeat');
});

test('FAQ markup comes only from visible question headings and the paragraph under them (AEO, 19 Nov 2026)', async () => {
  const { articleQuestionAnswers } = await import('../src/lib/article-answers.js');
  const html = '<p>Intro</p><h2>The short comparison</h2><p>Not a question so it is skipped entirely here.</p>'
    + '<h2>Questions</h2><h3>1. Can my child do Hifz online alongside school?</h3><p>Yes. Live one-to-one lessons can be arranged around school hours &amp; the family&#39;s time zone.</p>'
    + '<h3>Is there a short one?</h3><p>Too short.</p>'
    + '<h3>Does a heading without a paragraph count?</h3><h3>What age can a child start?</h3><p>Most children can start once they can sit with a screen for a short lesson and repeat sounds.</p>';
  const faqs = articleQuestionAnswers(html);
  assert.deepEqual(faqs.map(f => f.question), ['Can my child do Hifz online alongside school?', 'What age can a child start?']);
  assert.equal(faqs[0].answer, "Yes. Live one-to-one lessons can be arranged around school hours & the family's time zone.");
  const long = '<h2>Why does this matter so much?</h2><p>' + 'This sentence is part of a long answer. '.repeat(20) + '</p>';
  assert.ok(articleQuestionAnswers(long)[0].answer.length <= 321);
  assert.deepEqual(articleQuestionAnswers(''), []);
});

test('questions written in bold are read too, but a single call to action is not', async () => {
  const { articleQuestionAnswers } = await import('../src/lib/article-answers.js');
  const list = '<h2 id="section-common-questions">Common questions</h2>'
    + '<p><strong>Do I need to know Arabic before my first lesson?</strong> No. Beginners start with the letters and sounds.</p>'
    + '<p><strong>Can I pick a female teacher?</strong> Yes, ask when you book, &amp; the coordinator matches you: <a href="/free-trial">request a trial</a>.</p>'
    + '<h2>Start</h2><p><strong>Ready to begin?</strong> Request a free trial and the coordinator will suggest a time that suits your week.</p>';
  assert.deepEqual(articleQuestionAnswers(list), [
    { question: 'Do I need to know Arabic before my first lesson?', answer: 'No. Beginners start with the letters and sounds.' },
    { question: 'Can I pick a female teacher?', answer: 'Yes, ask when you book, & the coordinator matches you: request a trial.' },
  ]);
  const both = '<h2>Is online Hifz possible alongside school?</h2><p>Yes. Short daily lessons at a fixed time can be arranged around school.</p>' + list;
  assert.equal(articleQuestionAnswers(both).length, 3);
  assert.equal(articleQuestionAnswers(both, 2).length, 2);
});

test('a reading guide leads to its neighbours before articles on choosing a teacher (28 Dec 2026)', () => {
  const mk = (slug, category = 'Tajweed') => ({ slug, category, tags: ['Tajweed'] });
  const noon = ['noon-sakinah-and-tanween-rules', 'izhar-letters', 'idgham-letters', 'iqlab-letter-and-examples', 'ikhfa-letters', 'tanween-in-arabic'];
  const teachers = ['how-to-choose-an-online-tajweed-teacher-for-your-child', 'what-to-look-for-in-one-to-one-online-tajweed-lessons', 'tajweed-practice-with-feedback', 'online-tajweed-classes-adults-uae'];
  const posts = [...noon, ...teachers].map(slug => mk(slug));
  for (const post of posts.slice(0, noon.length)) {
    const picks = relatedArticles(post, posts).map(x => x.slug);
    assert.ok(picks.filter(slug => noon.includes(slug)).length >= 2, post.slug + ': ' + picks.join(', '));
  }
  assert.ok(relatedArticles(mk('izhar-letters'), posts).every(x => noon.includes(x.slug)));
});
