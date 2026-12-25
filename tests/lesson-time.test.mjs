import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DateTime } from "luxon";
import { schedulePreview } from "../src/lib/lesson-time.js";
import { LOCATIONS } from "../src/lib/locations.js";
import { schedulingLocations } from "../src/lib/location-schedule.js";

// Reference answer from Luxon, which the page used until 25 Dec 2026. The three western Canadian zones follow provincial rules
// that time-zone data may not have yet, so they have tests of their own in market-planning.test.mjs.
function reference(date, time, zone) {
  const local = DateTime.fromISO(`${date}T${time}`, { zone });
  if (!local.isValid || local.toFormat("yyyy-MM-dd'T'HH:mm") !== `${date}T${time}`) return null;
  const instants = local.getPossibleOffsets().map((d) => d.toMillis()).sort((a, b) => a - b), first = DateTime.fromMillis(instants[0], { zone });
  return { local: first.toFormat("ccc, d LLL yyyy, HH:mm ZZZZ"), comparison: first.setZone("Asia/Karachi").toFormat("ccc, d LLL yyyy, HH:mm ZZZZ"), utc: first.toUTC().toISO(), ambiguous: instants.length > 1 };
}
const zones = [...new Set([...LOCATIONS.flatMap((c) => schedulingLocations(c).map((p) => p.timezone)), "Asia/Karachi", "Asia/Kathmandu", "Australia/Lord_Howe", "Africa/Casablanca"])];

test("every zone on the site gives the same answer as Luxon, on ordinary days and around every clock change", () => {
  assert.ok(zones.length > 40, `${zones.length} zones`);
  let checked = 0, skipped = 0, twice = 0;
  for (const zone of zones) {
    if (["America/Vancouver", "America/Edmonton", "America/Winnipeg"].includes(zone)) continue;
    const dates = new Set(["2026-01-15", "2026-07-15", "2026-12-31", "2027-01-01", "2028-02-29"]);
    for (let day = DateTime.fromISO("2026-01-02", { zone: "UTC" }); day.year < 2028; day = day.plus({ days: 1 })) {
      const at = (d) => DateTime.fromMillis(d.toMillis(), { zone }).offset;
      if (at(day) !== at(day.minus({ days: 1 }))) for (const d of [-1, 0, 1]) dates.add(day.plus({ days: d }).toISODate());
    }
    for (const date of dates) for (const time of ["00:00", "00:30", "01:30", "02:00", "02:15", "02:30", "03:00", "12:00", "18:00", "23:59"]) {
      const expected = reference(date, time, zone), actual = schedulePreview(date, time, zone);
      assert.deepEqual(actual, expected, `${zone} ${date} ${time}`);
      checked++; if (!expected) skipped++; else if (expected.ambiguous) twice++;
    }
  }
  assert.ok(checked > 3000 && skipped > 20 && twice > 20, JSON.stringify({ checked, skipped, twice }));
});

test("input that is not a real local time is refused", () => {
  for (const [date, time, zone] of [["2026-02-30", "18:00", "Europe/London"], ["2026-01-15", "24:00", "Europe/London"], ["2026-01-15", "18:60", "Europe/London"], ["", "18:00", "Europe/London"], ["2026-01-15", "", "Europe/London"], ["2026-01-15", "18:00", "Not/AZone"], ["2026-01-15", "18:00", ""]]) assert.equal(schedulePreview(date, time, zone), null, `${date} ${time} ${zone}`);
});

test("the western Canadian zones show their permanent offset", () => {
  assert.equal(schedulePreview("2026-11-10", "18:00", "America/Vancouver").local, "Tue, 10 Nov 2026, 18:00 UTC-07:00");
  assert.equal(schedulePreview("2026-11-10", "18:00", "America/Winnipeg").comparison, "Wed, 11 Nov 2026, 04:00 GMT+5");
});

test("location pages stay light: the planner brings in neither the date library nor the list of places", () => {
  const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
  assert.doesNotMatch(read("src/lib/lesson-time.js"), /^\s*import\b/m);
  const imports = [...read("src/components/site/location-schedule.jsx").matchAll(/from "([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(imports, ["@/components/site/navigation-link", "react", "@/lib/lesson-time"]);
});
