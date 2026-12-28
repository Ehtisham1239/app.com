import { NavigationLink as Link } from "@/components/site/navigation-link";

// Every article in one topic, as plain links (owner, 27 Dec 2026). Used on guides, course pages and country pages.
export function TopicArticles({ id, heading, intro, links }) {
  if (!links?.length) return null;
  return (
    <nav aria-labelledby={id}>
      <h2 id={id} className="text-2xl sm:text-3xl">{heading}</h2>
      {intro && <p className="mt-2 max-w-3xl text-ink-soft">{intro}</p>}
      <ul className="mt-4 grid gap-x-10 sm:grid-cols-2">
        {links.map(({ label, href }) => (
          <li key={href} className="border-t border-line-strong">
            <Link href={href} prefetch={false} className="flex min-h-12 items-center py-2 font-semibold text-leaf-700 underline-offset-4 hover:underline">{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
