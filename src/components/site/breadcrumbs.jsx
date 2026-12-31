import { NavigationLink as Link } from "@/components/site/navigation-link";

// The one breadcrumb of the site. It stands above the page heading, in the same look on every page, and names the
// same steps as the page's BreadcrumbList data (31 Dec 2026; before, it stood above or below the heading, or under the
// picture, in four different looks).
export function Breadcrumbs({ items }) {
  if (!items?.length) return null;
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs mb-3">
      <ol>
        {items.map((item, index) => (
          <li key={item.path}>
            {index === items.length - 1
              ? <span aria-current="page">{item.name}</span>
              : <Link href={item.path} prefetch={item.path === "/" ? false : undefined}>{item.name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
