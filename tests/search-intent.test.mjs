import {test} from 'node:test';import assert from 'node:assert/strict';import {existsSync,readFileSync} from 'node:fs';
import {SEARCH_INTENTS} from '../src/lib/search-intent.js';import {courseVisual} from '../src/lib/card-presentation.js';
const seed=JSON.parse(readFileSync(new URL('../src/lib/seed-content.json',import.meta.url)));
test('site-wide search themes have separate principal routes and qualified evidence',()=>{
 const rows=Object.entries(SEARCH_INTENTS);assert.equal(rows.length,27);assert.equal(new Set(rows.map(([,r])=>r.phrase)).size,27);
 const map=JSON.parse(readFileSync(new URL('../content/seo-intent-map.json',import.meta.url))).competitorResearch;assert.match(map.evidence,/not confirmed top-ten rankings/);assert.equal(map.themes.length,10);
 for(const [path,r]of rows){assert.ok(path.startsWith('/'));assert.ok(r.heading&&r.intro);assert.ok((r.heading+' '+r.intro).toLowerCase().includes(r.phrase.toLowerCase()));}
});
test('every supported course retains a real image even when CMS cover fields are blank',()=>{
 for(const course of seed.courses){const visual=courseVisual({...course,cover_url:' ',cover_alt:' '});assert.ok(existsSync(new URL('../public'+visual.src,import.meta.url)),course.slug);assert.ok(visual.alt.length>25);}
 const custom=courseVisual({slug:'custom',cover_url:'/custom.webp',cover_alt:'A custom approved course illustration'});assert.equal(custom.src,'/custom.webp');assert.equal(custom.alt,'A custom approved course illustration');
});
 
const freeTrialPage = readFileSync(new URL('../src/app/(site)/free-trial/page.jsx', import.meta.url), 'utf8');
test('free-trial visible copy contains its curated high-intent topic', () => {
  assert.ok(freeTrialPage.includes(SEARCH_INTENTS['/free-trial'].phrase));
});

// 25 Dec 2026: the UK hub lost its main phrase when its long text was replaced, and nothing noticed until a live crawl.
test('every country hub says its main topic in the introduction visitors read first', () => {
  for (const slug of ['united-states', 'united-kingdom', 'canada', 'australia', 'united-arab-emirates']) {
    const { phrase, intro } = SEARCH_INTENTS[`/locations/${slug}`];
    assert.ok(intro.toLowerCase().includes(phrase.toLowerCase()), slug);
    assert.ok(intro.length < 300, `${slug}: ${intro.length} characters`);
  }
});
