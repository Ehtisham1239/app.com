import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import sharp from 'sharp';
import {createHash} from 'node:crypto';
import {analyzeSeo} from '../src/lib/seo.js';
const manifest=JSON.parse(readFileSync(new URL('../src/lib/image-manifest.json',import.meta.url)));
test('generated covers have real responsive dimensions and bounded payloads',async()=>{
 assert.equal(new Set(manifest.map(image=>image.name)).size,manifest.length);
 assert.equal(manifest.filter(image=>image.kind === "map").length,0);
 assert.equal(manifest.filter(image=>image.replacesLegacyVisual).length,171);
 for(const image of manifest){assert.ok(image.alt.length>30);assert.equal(image.width,1200);
  // 30 Dec 2026: the 67 pictures of the surah pages come in fewer sizes; on phones the first of them is not loaded at all.
  assert.deepEqual(image.variants.map(v=>v.width),image.name.startsWith('plate-surah-')?[1200]:[400,800,1200]);if(image.name.startsWith('plate-surah-'))assert.deepEqual(image.avif.map(v=>v.width),image.name.endsWith('-card')?[800]:[800,1200]);
 for(const variant of [...image.variants,...(image.avif||[])]){const path=new URL(`../public${variant.url}`,import.meta.url);const m=await sharp(readFileSync(path)).metadata();assert.equal(m.width,variant.width);assert.ok(statSync(path).size<200000,`${variant.url} is too large`);}}
});
test('original homepage artwork stays byte-identical',()=>{
 const protectedFiles={
  'public/brand/hero.webp':'2b8d1ad32a0067f608e014544d9d384cb7a6308833e252b1775d6cf411cbed0e',
  'public/brand/hero-320.webp':'dad63c68154b4c8b0a535706dad4c80b781f88d052321b5cd527002eec6ba173',
  // AVIF copies of the same artwork (26 Oct 2026): half the bytes for the mobile LCP image.
  'public/brand/hero.avif':'8e0ea0d7038dab326d28ff67d695a8e703a305da09a6beae6f2bdf14e695abae',
  'public/brand/hero-320.avif':'597cc2b4a571708eb5b3a930fc3405404e4fc2c6169a8e20de464187a1d09414',
  'public/brand/logo-160.webp':'8a7e6365d2653d25343039a39980301960d86a199d383b778795c4adc9e9a4a0',
 };
 for(const [file,hash] of Object.entries(protectedFiles))assert.equal(createHash('sha256').update(readFileSync(new URL(`../${file}`,import.meta.url))).digest('hex'),hash,file);
});
test('every regional CMS cover resolves to a unique learning scene with matching alternative text',()=>{
 const regional=manifest.filter(image=>image.name.startsWith('map-'));
 assert.equal(regional.length,165);
 assert.equal(new Set(regional.map(image=>image.url)).size,165);
 for(const image of regional){
  assert.match(image.url,/\/oqc-learning-/);
  assert.doesNotMatch(image.alt,/\bmap\b|outline|coordinates/i);
  assert.equal(image.kind,'photo');
  assert.equal(image.avif.length,3);
  assert.ok(image.previous_urls.some(url=>url.includes('map-')&&url.startsWith('https://')),image.name);
 }
 const aliases=manifest.flatMap(image=>[image.url,image.storage_url,...(image.previous_urls||[])].filter(Boolean).map(url=>[url,image.name]));
 const owners=new Map();for(const [url,name]of aliases){assert.ok(!owners.has(url)||owners.get(url)===name,`Ambiguous alias ${url}`);owners.set(url,name);}
});
test('all course, blog and location fallback covers resolve to registered generated assets',()=>{
 const seed=JSON.parse(readFileSync(new URL('../src/lib/seed-content.json',import.meta.url)));
 const covers=[...seed.courses,...seed.posts,...seed.pages.filter(p=>p.slug==='about'||/^(locations-|learning-)/.test(p.slug))];
 assert.equal(new Set(covers.map(row=>row.cover_url)).size,covers.length,'Distinct content needs distinct covers');
 for(const row of covers){assert.ok(manifest.some(m=>m.url===row.cover_url||m.storage_url===row.cover_url),row.slug);assert.ok(row.cover_alt.length>30,row.slug);}
});
test('CMS SEO audit catches a cover without descriptive alt text',()=>{
 assert.equal(analyzeSeo({cover_url:'/test.webp'}).checks.find(c=>c.id==='alt').pass,false);
 assert.equal(analyzeSeo({cover_url:'/test.webp',cover_alt:'A learner studying a workbook'}).checks.find(c=>c.id==='alt').pass,true);
});

test('phone course cards can select a smaller 600px AVIF with a lower download cost', async () => {
 const cms=JSON.parse(readFileSync(new URL('../src/lib/cms-image-manifest.json',import.meta.url)));
 const cards=[...manifest,...cms].filter(image=>image.avif?.some(variant=>variant.width===600));
 assert.equal(cards.length,6);
 for(const image of cards){
  const medium=image.avif.find(variant=>variant.width===600);
  const large=image.avif.find(variant=>variant.width===800);
  const file=new URL(`../public${medium.url}`,import.meta.url);
  assert.equal((await sharp(readFileSync(file)).metadata()).width,600);
  assert.equal(statSync(file).size,medium.bytes);
  assert.ok(medium.bytes<large.bytes*0.85,`${medium.url}: meaningful byte saving`);
 }
});


test('new homepage images have bounded responsive variants and the supplied logo retains a square aspect', async () => {
 for (const width of [320, 440, 640]) {
  for (const format of ['avif', 'webp']) {
   const file = new URL(`../public/brand/oqc-home-hero-v3-${width}.${format}`, import.meta.url);
   const { width: actualWidth, height } = await sharp(readFileSync(file)).metadata();
   assert.equal(actualWidth, width);
   assert.equal(height, Math.round(width * 12 / 11));
   assert.ok(statSync(file).size < 75000);
  }
 }
 const logo = new URL('../public/brand/oqc-logo-v3-320.webp', import.meta.url);
 const { width, height } = await sharp(readFileSync(logo)).metadata();
 assert.equal(width, 320);
 assert.equal(height, 320);
});
