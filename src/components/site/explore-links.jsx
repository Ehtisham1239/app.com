"use client";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { usePathname } from "next/navigation";

// The other key pages, linked from every public page (26 Nov 2026) except the home page, which already
// has its own way in to each of them. The page you are on and the thank-you pages are left out.
const LINKS = [
  { href: "/courses", title: "Quran courses", text: "Qaida, Tajweed, Hifz and more" },
  { href: "/pricing", title: "Fees and plans", text: "Monthly prices in your currency" },
  { href: "/free-trial", title: "Free 3-day trial", text: "Live and one-to-one, no card needed" },
  { href: "/faq", title: "Questions answered", text: "How online lessons work" },
  { href: "/locations", title: "Areas we teach", text: "Lesson times where you live" },
  { href: "/locations/united-states", title: "Online Quran classes in the USA", text: "US time zones, states and admissions" },
  { href: "/ramadan-2027", title: "Ramadan 2027", text: "Dates and a calendar with a juz a day" },
  { href: "/blog", title: "Learning guides", text: "Articles for parents and learners" },
  { href: "/about", title: "About the college", text: "How we teach" },
  { href: "/contact", title: "Contact admissions", text: "Talk to a coordinator" },
];

export function ExploreLinks() {
  const path = (usePathname() || "/").replace(/\/$/, "") || "/";
  if (path === "/" || /thank-you|\/trial-video|\/verify-certificate/.test(path)) return null;
  const items = LINKS.filter(({ href }) => path !== href).slice(0, 8);
  return (
    <nav aria-labelledby="explore-links-title" className="page-wrap explore-links">
      <h2 id="explore-links-title" className="text-2xl">More from the college</h2>
      <ul className="mt-5 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ href, title, text }) => (
          <li key={href}>
            <Link href={href} prefetch={false}>
              <span className="block font-semibold text-leaf-700">{title}</span>
              <span className="block text-[0.95rem] text-ink-soft">{text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
