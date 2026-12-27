import { clockPlaces, lessonClocks } from "@/lib/lesson-time";
import { digitalFace } from "@/lib/seven-segment";

// Digital clocks on the writing board, set to one lesson hour in the places a page is about (owner, 27 Dec 2026:
// digital clocks with a better design). Drawn as SVG, so a location page needs no photograph or clock font.

function DigitalFace({ hour, minute }) {
  const face = digitalFace({ hour, minute });
  return (
    <div className="digital-clock" aria-hidden="true">
      <div className="digital-clock-screen">
        <svg viewBox={face.viewBox} className="digital-clock-digits" focusable="false">
          {face.segments.map((segment, index) => <path key={index} d={segment.d} className={segment.on ? "lit" : "unlit"} />)}
          {face.dots.map((dot) => <circle key={dot.cy} cx={dot.cx} cy={dot.cy} r={dot.r} className="lit" />)}
        </svg>
        <span className="digital-clock-meridiem">
          <span className={face.meridiem === "am" ? "lit" : undefined}>AM</span>
          <span className={face.meridiem === "pm" ? "lit" : undefined}>PM</span>
        </span>
      </div>
    </div>
  );
}

export function PlaceClock({ places }) {
  const [first] = places;
  const shown = clockPlaces(places);
  const clocks = lessonClocks([first, ...shown]).slice(1);
  const single = clocks.length === 1;
  const columns = { 1: "max-w-xs", 2: "max-w-md grid-cols-2", 3: "max-w-xl grid-cols-1 min-[420px]:grid-cols-3", 4: "max-w-md grid-cols-2" }[clocks.length];
  return (
    <figure className={`board place-clock grid content-center gap-6 px-5 py-8 sm:py-10${single ? " place-clock-single" : ""}`} role="group" aria-label="One lesson on the local clocks">
      <ul className={`mx-auto grid w-full gap-x-5 gap-y-6 ${columns}`}>
        {clocks.map((clock) => (
          <li key={clock.name} className="text-center">
            <DigitalFace {...clock} />
            <p className={`mt-3 font-display font-semibold leading-tight text-mushaf-900 ${single ? "text-2xl" : "text-base"}`}>{clock.name}</p>
            <p className="sr-only">{digitalFace(clock).label}</p>
          </li>
        ))}
      </ul>
      <figcaption className="mx-auto max-w-md text-center text-[0.98rem] leading-relaxed text-ink-soft">
        {single ? `We book your lessons on this clock: ${clocks[0].name} time.` : "The same moment in each place. We book your lessons on the clock where you live."}
      </figcaption>
    </figure>
  );
}
