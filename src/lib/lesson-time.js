// Lesson-time preview for the planner on location pages and for the trial form. It runs in the browser on every location page,
// so it uses the browser's own time-zone data: the date library and the list of places it needed before cost 30 KB there
// (25 Dec 2026). Import nothing here; tests/lesson-time.test.mjs checks the results against Luxon.
const DAY = 86_400_000;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Verified 10 November 2026: older browser time-zone data can still fall back in November.
// Applies only to these IANA zones; historical dates and other provinces retain their own rules.
// Sources:
// https://www2.gov.bc.ca/gov/content/governments/celebrating-british-columbia/daylight-saving-time
// https://www.alberta.ca/albertas-new-time-system-abt
// https://www.gov.mb.ca/timechange/
const PERMANENT_FROM = "2026-11-01";
const PERMANENT_OFFSETS = { "America/Vancouver": -420, "America/Edmonton": -360, "America/Winnipeg": -300 };

const clocks = new Map();
function clock(ms, timeZone) {
  if (!clocks.has(timeZone)) clocks.set(timeZone, new Intl.DateTimeFormat("en-US", { timeZone, hourCycle: "h23", weekday: "short", year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit", timeZoneName: "short" }));
  return Object.fromEntries(clocks.get(timeZone).formatToParts(ms).map(({ type, value }) => [type, value]));
}
/** Minutes a zone is ahead of UTC at one instant. */
function offsetAt(ms, timeZone) {
  const c = clock(ms, timeZone);
  return (Date.UTC(c.year, MONTHS.indexOf(c.month), c.day, c.hour, c.minute, c.second) - ms) / 60_000;
}
const label = (c, zoneName = c.timeZoneName) => `${c.weekday}, ${c.day} ${c.month} ${c.year}, ${c.hour}:${c.minute} ${zoneName}`;
const utcOffset = (minutes) => `UTC${minutes < 0 ? "-" : "+"}${String(Math.floor(Math.abs(minutes) / 60)).padStart(2, "0")}:${String(Math.abs(minutes) % 60).padStart(2, "0")}`;

/** The chosen local time as an instant, or null when the date, time or zone is not valid or the clocks skip that time. */
export function schedulePreview(date, time, zone, comparisonZone = "Asia/Karachi") {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) return null;
  const wall = Date.parse(`${date}T${time}:00Z`);
  // 30 February rolls over to March and 24:00 to the next day: neither is what the visitor chose.
  if (!Number.isFinite(wall) || new Date(wall).toISOString().slice(0, 16) !== `${date}T${time}`) return null;
  try {
    const permanent = date >= PERMANENT_FROM ? PERMANENT_OFFSETS[zone] : undefined;
    // The offsets in force a day before and a day after cover a clock change on the day itself.
    const offsets = permanent === undefined ? [...new Set([offsetAt(wall - DAY, zone), offsetAt(wall + DAY, zone)])] : [permanent];
    const instants = offsets.map((offset) => wall - offset * 60_000).filter((ms, i) => permanent !== undefined || offsetAt(ms, zone) === offsets[i]).sort((a, b) => a - b);
    if (!instants.length) return null; // A spring change skips this time; never silently move the request.
    const [instant] = instants;
    return {
      local: permanent === undefined ? label(clock(instant, zone)) : label(clock(wall, "UTC"), utcOffset(permanent)),
      comparison: label(clock(instant, comparisonZone)),
      utc: new Date(instant).toISOString(), ambiguous: instants.length > 1,
    };
  } catch { return null; } // Not a time zone this browser knows.
}
