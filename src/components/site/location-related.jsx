import { NavigationLink as Link } from "@/components/site/navigation-link";
import { relatedLocationLinks } from "@/lib/locations";

// `approved` pages are open to search engines; they link to places a family would look at next instead of the ring of hidden pages.
export function LocationRelated({ country, city, approved = false }) {
  const links = relatedLocationLinks(country, city, { ring: !approved });
  if (!links.length) return null;
  return <nav aria-labelledby="related-places" className="border-t border-gold-300 pt-8">
    <h2 id="related-places" className="text-2xl">Other places with online Quran lesson guides</h2>
    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">{links.map((l) => <li key={l.path}><Link className="inline-flex min-h-11 items-center text-leaf-700 underline underline-offset-4" href={l.path}>{l.name}</Link></li>)}</ul>
  </nav>;
}
