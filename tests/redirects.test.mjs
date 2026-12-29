import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import nextConfig from '../next.config.mjs';
import {LOCATIONS,INDEXED_MARKETS,locationCmsSlug,locationPath,isLiveLocation,retiredLocationTarget,RESTORED_LOCATION_PATHS} from '../src/lib/locations.js';
import {LEARNING_GUIDES} from '../src/lib/learning-guides.js';
import {BARE_HOST,OLD_ADDRESSES,WWW_ORIGIN,wwwAddress} from '../src/lib/old-addresses.js';

const redirects=await nextConfig.redirects();
const bySource=new Map(redirects.map(r=>[r.source,r]));
const page=(address)=>address.split('#')[0];

test('no rule in the config touches the bare domain: src/proxy.js answers it alone',()=>{
  // There the redirect carries HSTS (22 Dec 2026) and goes to the final page in one stop (29 Dec 2026).
  assert.equal(BARE_HOST,'onlinequrancollege.com');assert.equal(WWW_ORIGIN,'https://www.onlinequrancollege.com');
  for(const rule of redirects){assert.deepEqual(rule.missing,[{type:'host',value:BARE_HOST}],rule.source);assert.equal(rule.has?.some(h=>h.type==='host')??false,false,rule.source);}
});

test('the slash at the end of an address is removed by our own first rule, not by Next.js',()=>{
  // The built-in rule runs before src/proxy.js, so https://onlinequrancollege.com/book-now/ took three stops.
  assert.equal(nextConfig.skipTrailingSlashRedirect,true);
  assert.equal(redirects[0].source,'/:path+/');assert.equal(redirects[0].destination,'/:path+');assert.equal(redirects[0].permanent,true);
});

test('an old address on the bare domain leads to the final www page in one stop',()=>{
  assert.ok(Object.keys(OLD_ADDRESSES).length>=35);
  for(const [old,target] of Object.entries(OLD_ADDRESSES)){
    assert.equal(bySource.get(old)?.destination,target,old);assert.equal(bySource.get(old).permanent,true,old);
    assert.equal(bySource.has(page(target)),false,`${old} would stop once more at ${target}`);
    for(const form of [old,old+'/'])assert.equal(wwwAddress(form).href,WWW_ORIGIN+target,form);
  }
  for(const [from,to] of [['/','/'],['/courses','/courses'],['/courses/','/courses'],['/robots.txt','/robots.txt'],['/sitemap.xml','/sitemap.xml'],['/2013/03/09/some-post/','/2013/03/09/some-post'],['/constructor','/constructor'],['/caf%C3%A9/','/caf%C3%A9']])assert.equal(wwwAddress(from).href,WWW_ORIGIN+to,from);
  assert.equal(wwwAddress('/book-now/','?utm_source=x&gclid=a%20b').href,WWW_ORIGIN+'/free-trial?utm_source=x&gclid=a%20b');
  assert.equal(wwwAddress('/tajweed-quiz/','?utm_source=x').href,WWW_ORIGIN+'/blog/noon-sakinah-and-tanween-rules?utm_source=x#test-yourself');
  for(const path of ['//evil.example/','//evil.example','/\\evil.example/','/@evil.example/','https://evil.example/','/%2F%2Fevil.example'])assert.equal(wwwAddress(path).origin,WWW_ORIGIN,path);
});

test('homepage and canonical learning/location pages are not redirect sources',()=>{
  for(const path of ['/','/courses','/blog','/pricing','/free-trial','/locations',...INDEXED_MARKETS.map(slug=>'/locations/'+slug)])assert.equal(bySource.has(path),false,path);
  const source=readFileSync(new URL('../src/proxy.js',import.meta.url),'utf8');
  const matchers=JSON.parse(source.match(/matcher:\s*(\[[\s\S]*?^  \]),/m)[1]);
  assert.deepEqual(matchers,[{source:'/:path*',has:[{type:'host',value:'onlinequrancollege.com'}]},'/admin/:path*','/auth/:path*','/parents','/parents/:path*',{source:'/:path*',has:[{type:'query',key:'jkit-ajax-request'}]}, ...['page','category'].map(key=>({source:'/blog',has:[{type:'query',key}]}))]);
});

// Live pages have no redirect of their own. A retired place (owner, 29 Dec 2026) leads to its country, or to Europe on /locations.
test('every country and city address is a live page or leads to one in a single stop',()=>{
  for(const country of LOCATIONS){
    for(const city of [null,...country.cities]){
      const live=isLiveLocation(country,city),path=locationPath(country,city);
      const target=live?path:retiredLocationTarget(country);
      const cms=bySource.get('/'+locationCmsSlug(country,city));
      assert.equal(cms?.destination,target,'/'+locationCmsSlug(country,city));assert.equal(cms.permanent,true);
      if(live)assert.equal(bySource.has(path),false,path+' is live and must not redirect');
      else{const route=bySource.get(path);assert.equal(route?.destination,target,path);assert.equal(route.permanent,true);}
    }
  }
  assert.equal(bySource.get('/locations/germany/berlin').destination,'/locations/germany');
  assert.equal(bySource.get('/locations/greece').destination,'/locations#europe-lessons');
  assert.equal(bySource.get('/locations/greece/athens').destination,'/locations#europe-lessons');
});

test('redirect sources are unique and have no self redirects, chains or external targets',()=>{
  assert.equal(bySource.size,redirects.length);
  for(const rule of redirects){assert.ok(rule.destination.startsWith('/')&&!rule.destination.startsWith('//'));assert.notEqual(rule.source,rule.destination);assert.equal(bySource.has(page(rule.destination)),false,`${rule.source} creates a chain`);}
});

test('existing country, city, course and guide aliases retain their intended destinations',()=>{
  for(const [alias,country]of [['uk','united-kingdom'],['usa','united-states'],['australia','australia']])assert.equal(bySource.get('/online-quran-classes-'+alias)?.destination,'/locations/'+country);
  for(const city of ['london','birmingham','manchester','leeds','bradford','leicester'])assert.equal(bySource.get('/online-quran-classes-'+city)?.destination,'/locations/united-kingdom/'+city);
  for(const course of ['noorani-qaida','quran-nazara','hifz-quran','arabic-language','quran-translation','hadith-translation'])assert.equal(bySource.get('/'+course)?.destination,'/courses/'+course);
  for(const guide of LEARNING_GUIDES)assert.equal(bySource.get('/'+guide.slug)?.destination,guide.path);
  assert.equal(bySource.get('/login.html')?.destination,'/login');assert.equal(bySource.has('/login'),false,'/login must serve its own noindex page, not redirect to the robots-blocked /admin/login');assert.equal(bySource.get('/register')?.destination,'/free-trial');
});


test('recovered legacy memorisation and parenting articles map directly to relevant blog guides',()=>{
  for(const [source,target] of [['/how-to-learn-quran-by-heart-2','/blog/memorization-techniques-for-beginners'],['/start-teaching-the-quran-to-your-children','/blog/help-your-kids-learn-quran-online']]){
    assert.equal(bySource.get(source)?.destination,target);
    assert.equal(bySource.get(source)?.permanent,true);
  }
  assert.equal(bySource.has('/basic-islamic-education'),false,'Broad course scope still needs a separate decision');
});

test('indexed legacy WordPress course and services pages map to their exact current equivalents',()=>{
  for(const [source,target] of [['/quran-nazara-course','/courses/quran-nazara'],['/services','/courses'],['/hifz-ul-quran-course','/courses/hifz-quran']]){
    assert.equal(bySource.get(source)?.destination,target,source);
    assert.equal(bySource.get(source)?.permanent,true,source);
  }
  assert.equal(bySource.has('/ramzan-course'),false,'No current Ramadan course: keep the legacy URL a 404 rather than a soft-404 redirect');
});

test('legacy relative contact, course and location URLs reach the intended public pages', () => {
  for (const [source, destination] of [
    ['/book-now', '/free-trial'],
    ['/op/book-now-online-quran-free-classes', '/free-trial'],
    ['/:section(about|contact|pricing|privacy-policy)/pricing', '/pricing'],
    ['/:section(about|contact|pricing|privacy-policy)/hadith-translation', '/courses/hadith-translation'],
    ['/:section(about|contact|pricing|privacy-policy)/online-quran-classes-leeds', '/locations/united-kingdom/leeds'],
  ]) {
    assert.equal(bySource.get(source)?.destination, destination, source);
    assert.equal(bySource.get(source)?.permanent, true, source);
  }
});

test('old WordPress feed, archive and sitemap URLs move to their current equivalents (17 Nov 2026)',()=>{
  const expected=[['/feed','/blog/feed.xml'],['/blog/feed','/blog/feed.xml'],['/comments/feed','/blog/feed.xml'],['/category/:slug*','/blog'],['/tag/:slug*','/blog'],['/author/:slug*','/about'],['/index.php','/']];
  for(const [source,destination] of expected){const rule=bySource.get(source);assert.ok(rule,source);assert.equal(rule.destination,destination,source);assert.equal(rule.permanent,true,source);}
  const sitemaps=redirects.find(r=>r.source.includes('sitemap_index|wp-sitemap'));
  assert.equal(sitemaps?.destination,'/sitemap.xml');
  assert.equal(bySource.has('/ramzan-course'),false,'no exact equivalent: stays a 404');
});

test('the duplicate Quran Recitation course moves to the Nazara course (owner, 17 Nov 2026)',()=>{
  const rule=bySource.get('/courses/quran-recitation');
  assert.equal(rule?.destination,'/courses/quran-nazara');
  assert.equal(rule.permanent,true);
  assert.equal(bySource.has('/courses/quran-nazara'),false,'the kept course is not itself redirected');
});

test('the renamed teacher profile keeps its old URL alive with one 301',()=>{
  const rule=bySource.get('/teachers/ustadha-aisha');
  assert.equal(rule?.destination,'/teachers/aisha');assert.equal(rule.permanent,true);
  assert.equal(bySource.has('/teachers/aisha'),false);
});

test('retired duplicate CMS pages 301 to their live equivalents',()=>{
  for(const [from,to] of [['/online-quran-academy','/'],['/free-trial-video-guide','/trial-video'],['/online-quran-classes-in-perth-australia','/locations/australia/perth']]){
    const rule=bySource.get(from);assert.equal(rule?.destination,to,from);assert.equal(rule.permanent,true);
  }
});

test('mistyped Australia city links in the CMS body redirect to the real city pages',()=>{
  for(const [from,to] of [['/locations/australia/australia-melbourne','/locations/australia/melbourne'],['/locations/australia/locations-australia-brisbane','/locations/australia/brisbane']]){
    const rule=bySource.get(from);
    assert.ok(rule,from);
    assert.equal(rule.destination,to);
    assert.equal(rule.permanent,true);
    assert.ok(RESTORED_LOCATION_PATHS.includes(to)||INDEXED_MARKETS.some(m=>to.startsWith('/locations/'+m+'/')),to+' is a live city page');
  }
});

// Semrush Site Audit, 12 Dec 2026: 11 Australian articles link to three blog slugs that were never published.
test('mistyped blog links in CMS bodies reach the published article in one hop',()=>{
  const expected={
    '/blog/how-parents-can-monitor-their-childs-online-quran-learning-progress':'/blog/how-can-parents-monitor-their-child-s-online-quran-learning-progress',
    '/blog/how-to-choose-a-qualified-online-quran-teacher-for-your-child':'/blog/how-to-choose-a-qualified-online-quran-teacher-for-your-child-in-australia',
    // Never-published slugs found by the 21 Dec 2026 site crawl.
    '/blog/online-quran-learning-for-adults-returning-after-a-long-break':'/blog/returning-to-quran-study-adults',
  };
  for(const [source,destination] of Object.entries(expected)){
    const rule=bySource.get(source);
    assert.equal(rule?.destination,destination,source);
    assert.equal(rule.permanent,true);
    assert.equal(bySource.has(destination),false,destination+' must not redirect again');
  }
  // Published as articles (17 and 23 Dec 2026): a redirect would hide them and the sitemap would list a redirecting URL.
  for(const slug of ['female-quran-teachers-for-online-reading-and-tajweed-lessons','online-quran-recitation-classes-with-personalised-feedback']) assert.equal(bySource.has('/blog/'+slug),false,slug);
  assert.equal(bySource.has('/blog/what-to-look-for-in-one-to-one-online-tajweed-lessons'),false);
  assert.equal(bySource.has('/blog/how-to-keep-children-engaged-during-online-quran-lessons'),false);
});

test('static US landing pages are cacheable at the edge but revalidated by browsers',async()=>{
  const {default:config}=await import('../next.config.mjs');
  const rules=await config.headers();
  for(const source of ['/usa-quran-classes','/usa-quran-classes/states']){
    const rule=rules.find((r)=>r.source===source);
    const value=rule?.headers.find((h)=>h.key==='Cache-Control')?.value||'';
    assert.match(value,/max-age=0/,source);
    assert.match(value,/s-maxage=3600/,source);
  }
  // The thank-you page is per visitor/lead and stays uncached.
  assert.equal(rules.some((r)=>r.source==='/usa-quran-classes/thank-you'),false);
});
