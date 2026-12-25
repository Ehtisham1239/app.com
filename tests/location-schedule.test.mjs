import { test } from "node:test";
import assert from "node:assert/strict";
import { schedulePreview } from "../src/lib/lesson-time.js";
import { schedulingLocations } from "../src/lib/location-schedule.js";
import { getLocation, locationTimeZone } from "../src/lib/locations.js";
import { CURRENCIES } from "../src/lib/constants.js";
import { LOCATIONS } from "../src/lib/locations.js";
import { validPriceAmount, formatMoney, toMinor, fromMinor } from "../src/lib/format.js";
import config from "../next.config.mjs";
test("city scheduling respects different zones and seasonal clock changes", () => {
  const us=getLocation("united-states"),la=us.cities.find(c=>c.slug==='los-angeles');
  assert.equal(locationTimeZone(us,la),'America/Los_Angeles');
  const winter=schedulePreview('2026-01-15','18:00',locationTimeZone(us,la));
  const summer=schedulePreview('2026-07-15','18:00',locationTimeZone(us,la));
  assert.equal(winter.utc,'2026-01-16T02:00:00.000Z');
  assert.equal(summer.utc,'2026-07-16T01:00:00.000Z');
  assert.equal(schedulePreview('2026-03-08','02:30','America/Los_Angeles'),null);
  assert.equal(schedulePreview('2026-11-01','01:30','America/Los_Angeles').ambiguous,true);
  assert.equal(schedulePreview('2026-02-30','18:00','Europe/London'),null);
  assert.equal(schedulePreview('','18:00','Europe/London'),null);
  assert.equal(schedulingLocations(getLocation('australia')).find(c=>c.slug==='perth').timezone,'Australia/Perth');
  const australia = schedulingLocations(getLocation('australia'));
  const planningZones = Object.fromEntries(australia.map(({ name, timezone }) => [name, timezone]));
  assert.equal(planningZones.Hobart, 'Australia/Hobart');
  assert.equal(planningZones.Canberra, 'Australia/Sydney');
  assert.equal(planningZones.Darwin, 'Australia/Darwin');
  assert.equal(schedulePreview('2026-11-20','18:00',planningZones.Hobart).utc, '2026-11-20T07:00:00.000Z');
  assert.equal(schedulePreview('2026-11-20','18:00',planningZones.Darwin).utc, '2026-11-20T08:30:00.000Z');
});
test("all location currencies are editable without creating or converting prices",()=>{
  for(const c of LOCATIONS)assert.ok(CURRENCIES.includes(c.currency),c.currency);
  assert.equal(new Set(CURRENCIES).size,CURRENCIES.length);
  assert.equal(validPriceAmount('1200','ISK'),true);
  assert.equal(validPriceAmount('12.50','ISK'),false);
  for(const input of ['', '-1', '0x100','1e4','1.234','999999999'])assert.equal(validPriceAmount(input,'EUR'),false,input);
  assert.equal(validPriceAmount('12.50','EUR'),true);
  assert.equal(fromMinor(toMinor('12.50')),'12.50');
  assert.match(formatMoney(120000,'ISK'),/1,200/);
});
test("legacy regional paths resolve directly to relevant routes",async()=>{
  const redirects=await config.redirects();
  const uk=getLocation('united-kingdom');
  for(const name of ['london','birmingham','manchester','leeds','bradford','leicester']){
    assert.ok(uk.cities.some(c=>c.slug===name));
    const r=redirects.find(r=>r.source===`/online-quran-classes-${name}`);
    assert.equal(r.destination,'/locations/united-kingdom/'+name);assert.equal(r.permanent,true);
  }
  assert.equal(redirects.find(r=>r.source==='/online-quran-classes-uk').destination,'/locations/united-kingdom');
});
test("US planner includes Mountain time and Phoenix without adding indexed city duplicates",()=>{
 const places=schedulingLocations(getLocation('united-states'));
 assert.equal(places.find(p=>p.name==='Denver').timezone,'America/Denver');
 assert.equal(places.find(p=>p.name==='Phoenix').timezone,'America/Phoenix');
 assert.equal(schedulePreview('2026-07-15','18:00','America/Denver').utc,'2026-07-16T00:00:00.000Z');
 assert.equal(schedulePreview('2026-07-15','18:00','America/Phoenix').utc,'2026-07-16T01:00:00.000Z');
 assert.equal(getLocation('united-states').cities.some(c=>c.name==='Denver'),false);
 // Hawaii keeps one offset all year; Alaska moves with daylight saving.
 assert.equal(places.find(p=>p.name==='Honolulu').timezone,'Pacific/Honolulu');
 assert.equal(schedulePreview('2026-07-15','18:00','Pacific/Honolulu').utc,'2026-07-16T04:00:00.000Z');
 assert.equal(schedulePreview('2026-01-15','18:00','Pacific/Honolulu').utc,'2026-01-16T04:00:00.000Z');
 assert.equal(schedulePreview('2026-07-15','18:00','America/Anchorage').utc,'2026-07-16T02:00:00.000Z');
 assert.equal(schedulePreview('2026-01-15','18:00','America/Anchorage').utc,'2026-01-16T03:00:00.000Z');
 assert.equal(getLocation('united-states').cities.some(c=>c.name==='Honolulu'),false);
});
test('known CMS aliases redirect before rendering with one unique mapping per source',async()=>{
 const{LEARNING_GUIDES}=await import('../src/lib/learning-guides.js');
 const rules=await config.redirects();assert.equal(new Set(rules.map(r=>r.source)).size,rules.length);
 for(const g of LEARNING_GUIDES)assert.equal(rules.find(r=>r.source==='/'+g.slug).destination,g.path);
 assert.equal(rules.find(r=>r.source==='/locations-united-kingdom-london').destination,'/locations/united-kingdom/london');
});

test("every location and the admin price list use only GBP, USD, AUD or AED", () => {
  const allowed = ["USD", "GBP", "AUD", "AED"];
  assert.deepEqual([...CURRENCIES].sort(), [...allowed].sort());
  for (const country of LOCATIONS) assert.ok(allowed.includes(country.currency), `${country.name}: ${country.currency}`);
});
