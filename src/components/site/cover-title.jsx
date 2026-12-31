// The page heading already supplies the title to assistive technology.
export function CoverTitle({ title }) {
  if (typeof title !== "string" || !title.trim()) return null;
  return <p aria-hidden="true" className="cover-title" dir="auto">{title}</p>;
}
