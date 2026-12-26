import { clockPlaces, lessonClocks } from "@/lib/lesson-time";

// Clocks on the writing board, set to one lesson hour in the places a page is about. Drawn as SVG, so a
// location page needs no photograph of a room that could be anywhere.
const NUMERALS = "٠١٢٣٤٥٦٧٨٩";

const spoken = ({ hour, minute }) => `${hour % 12 || 12}${minute ? `:${String(minute).padStart(2, "0")}` : ""}\u00a0${hour < 12 ? "am" : "pm"}`;

function Face({ hour, minute }) {
  const hand = (turn, length) => ({ x2: (100 + length * Math.sin(turn)).toFixed(1), y2: (100 - length * Math.cos(turn)).toFixed(1) });
  return (
    <svg viewBox="0 0 200 200" className="block w-full" aria-hidden="true" focusable="false" lang="ar">
      <circle cx="100" cy="100" r="96" fill="#fffaf0" stroke="#c9a13b" strokeWidth="6" />
      <circle cx="100" cy="100" r="88" fill="none" stroke="#e8cf86" strokeWidth="1.6" />
      {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => {
        const turn = (n * Math.PI) / 6;
        return <text key={n} x={(100 + 70 * Math.sin(turn)).toFixed(1)} y={(100 - 70 * Math.cos(turn) + 7).toFixed(1)} textAnchor="middle" fontSize="21" fill="#0d4a1c">{String(n).replace(/\d/g, (digit) => NUMERALS[digit])}</text>;
      })}
      <line x1="100" y1="100" {...hand(((hour % 12) + minute / 60) * (Math.PI / 6), 40)} stroke="#0d4a1c" strokeWidth="7" strokeLinecap="round" />
      <line x1="100" y1="100" {...hand(minute * (Math.PI / 30), 60)} stroke="#0c6c0c" strokeWidth="4.6" strokeLinecap="round" />
      <circle cx="100" cy="100" r="6" fill="#c9a13b" />
    </svg>
  );
}

export function PlaceClock({ places }) {
  const [first] = places;
  const shown = clockPlaces(places);
  const clocks = lessonClocks([first, ...shown]).slice(1);
  const single = clocks.length === 1;
  const columns = { 1: "max-w-52", 2: "max-w-xs grid-cols-2", 3: "max-w-sm grid-cols-3", 4: "max-w-lg grid-cols-2 sm:grid-cols-4" }[clocks.length];
  return (
    <figure className="board place-clock grid content-center gap-5 px-5 py-8 sm:py-10" role="group" aria-label="One lesson on the local clocks">
      <ul className={`mx-auto grid w-full gap-x-5 gap-y-6 ${columns}`}>
        {clocks.map((clock) => (
          <li key={clock.name} className="text-center">
            <Face {...clock} />
            <p className={`mt-3 font-display font-semibold leading-tight text-white ${single ? "text-2xl" : "text-base"}`}>{clock.name}</p>
            <p className={`text-gold-300 ${single ? "text-lg" : "text-[0.95rem]"}`}>{spoken(clock)}</p>
          </li>
        ))}
      </ul>
      <figcaption className="mx-auto max-w-md text-center text-[0.98rem] leading-relaxed text-white/90">
        {single ? `We book your lessons on this clock: ${clocks[0].name} time.` : "The same moment in each place. We book your lessons on the clock where you live."}
      </figcaption>
    </figure>
  );
}
