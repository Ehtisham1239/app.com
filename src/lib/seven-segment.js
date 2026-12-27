// Digital lesson clocks (owner, 27 Dec 2026: "jo site pr ⌚️ bni haan wo unko digital bnao or design be acha sa bnao").
// Seven-segment digits drawn as SVG paths, so the site loads no clock font. The same drawing is used by the clocks on
// place pages (src/components/site/place-clock.jsx) and by the clock pictures (scripts/lesson-plates/plates.mjs).
// A clock always has four digit places, like a real one: before 10 o'clock the first place stays dark.

const W = 56; // one digit
const H = 100;
const T = 11; // segment thickness
const G = 1.6; // gap between segments
const GAP = 14; // between the two digits of the hour or of the minutes
const COLON = 30;
const SLANT = 0.12; // digits lean to the right, as on a clock display

export const SEGMENTS_BY_DIGIT = ["abcdef", "bc", "abdeg", "abcdg", "bcfg", "acdfg", "acdefg", "abc", "abcdefg", "abcdfg"];
const ORDER = ["a", "b", "c", "d", "e", "f", "g"];

const lean = ([x, y]) => [x + (H - y) * SLANT, y];
const path = (points) => `M${points.map(lean).map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`;

function across(x0, y) {
  const x1 = x0 + T / 2 + G, x2 = x0 + W - T / 2 - G;
  return [[x1, y], [x1 + T / 2, y - T / 2], [x2 - T / 2, y - T / 2], [x2, y], [x2 - T / 2, y + T / 2], [x1 + T / 2, y + T / 2]];
}

function down(x, top, bottom) {
  const y1 = top + G, y2 = bottom - G;
  return [[x, y1], [x + T / 2, y1 + T / 2], [x + T / 2, y2 - T / 2], [x, y2], [x - T / 2, y2 - T / 2], [x - T / 2, y1 + T / 2]];
}

function digitSegments(x0) {
  return {
    a: across(x0, T / 2),
    b: down(x0 + W - T / 2, T / 2, H / 2),
    c: down(x0 + W - T / 2, H / 2, H - T / 2),
    d: across(x0, H - T / 2),
    e: down(x0 + T / 2, H / 2, H - T / 2),
    f: down(x0 + T / 2, T / 2, H / 2),
    g: across(x0, H / 2),
  };
}

const PLACES = [0, W + GAP, 2 * W + GAP + COLON, 3 * W + 2 * GAP + COLON];
const COLON_X = 2 * W + GAP + COLON / 2;
const WIDTH = 4 * W + 2 * GAP + COLON + H * SLANT;

/**
 * The drawing of a 12-hour digital clock showing hour:minute (hour 0-23).
 * Returns the SVG viewBox, every segment with whether it is lit, the two colon dots, am/pm and a spoken label.
 */
export function digitalFace({ hour, minute = 0 }) {
  const h = Number(hour), m = Number(minute);
  const twelve = h % 12 || 12;
  const digits = [twelve >= 10 ? 1 : null, twelve % 10, Math.floor(m / 10), m % 10];
  const segments = digits.flatMap((digit, place) => {
    const shapes = digitSegments(PLACES[place]);
    const lit = digit === null ? "" : SEGMENTS_BY_DIGIT[digit];
    return ORDER.map((name) => ({ d: path(shapes[name]), on: lit.includes(name) }));
  });
  const dots = [0.3, 0.7].map((at) => {
    const [cx, cy] = lean([COLON_X, H * at]);
    return { cx: Number(cx.toFixed(1)), cy: Number(cy.toFixed(1)), r: Number((T * 0.58).toFixed(1)) };
  });
  const meridiem = h < 12 ? "am" : "pm";
  return {
    viewBox: `0 0 ${WIDTH.toFixed(0)} ${H}`,
    segments,
    dots,
    meridiem,
    digits,
    label: `${twelve}${m ? `:${String(m).padStart(2, "0")}` : ""}\u00a0${meridiem}`,
  };
}
