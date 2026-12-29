import { NavigationLink as Link } from "@/components/site/navigation-link";

// The parts that both country pages on Ramadan use: the iftar table, the table of lesson hours, and how a source is linked.
export const LINK = "font-semibold text-leaf-700 underline underline-offset-4";
export const WORDS = "mt-5 max-w-3xl space-y-4 text-[1.05rem] leading-relaxed text-ink-soft";

export const Source = ({ label, href }) => <a className={LINK} href={href} target="_blank" rel="noopener noreferrer">{label}</a>;

export function IftarTable({ table }) {
  return (
    <div className="mt-6 overflow-x-auto" role="region" aria-label="Iftar times by city and date" tabIndex={0}>
      <table className="w-full min-w-[34rem] border-collapse text-left text-[0.98rem]">
        <caption className="sr-only">Approximate iftar (sunset) times by city and date, local time</caption>
        <thead>
          <tr className="border-b border-gold-300 text-mushaf-900">
            <th scope="col" className="py-3 pr-4 font-semibold">City</th>
            {table.dates.map((date) => <th key={date} scope="col" className="py-3 pr-4 font-semibold">{date}</th>)}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.name} className="border-b border-line">
              <th scope="row" className="py-3 pr-4 font-semibold"><Link className="text-leaf-700 underline underline-offset-4" href={row.path}>{row.name}</Link>{row.zone && <span className="block text-[0.9rem] font-normal text-ink-soft">{row.zone}</span>}</th>
              {row.times.map((time, i) => <td key={table.dates[i]} className="whitespace-nowrap py-3 pr-4 tabular-nums">{time}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function LessonTable({ rows, before }) {
  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full border-collapse text-left text-[0.98rem]">
        <caption className="sr-only">Lesson hours that fit around iftar, local time</caption>
        <thead>
          <tr className="border-b border-gold-300 text-mushaf-900">
            <th scope="col" className="py-3 pr-4 font-semibold">City</th>
            <th scope="col" className="py-3 pr-4 font-semibold">{before}</th>
            <th scope="col" className="py-3 pr-4 font-semibold">After iftar, from</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name} className="border-b border-line">
              <th scope="row" className="py-3 pr-4 font-semibold">{row.name}</th>
              <td className="py-3 pr-4 tabular-nums">about {row.beforeIftar}</td>
              <td className="py-3 pr-4 tabular-nums">about {row.afterIftar}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
