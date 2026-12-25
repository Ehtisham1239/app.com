import { organizationIdentityProfiles } from "@/lib/seo";

const OFFICIAL_LABELS = {
  "www.facebook.com": "Facebook",
  "www.instagram.com": "Instagram",
  "x.com": "X (Twitter)",
  "www.trustpilot.com": "Trustpilot",
};

export function OfficialProfileLinks({ social }) {
  const profiles = organizationIdentityProfiles(social);
  if (!profiles.length) return null;

  return (
    <nav aria-label="Official Online Quran College profiles" className="flex flex-wrap gap-x-6 gap-y-1">
      {profiles.map((url) => (
        <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold text-leaf-700 underline underline-offset-4">
          {OFFICIAL_LABELS[new URL(url).hostname]}
        </a>
      ))}
    </nav>
  );
}
