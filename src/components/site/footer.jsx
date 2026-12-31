import { NavigationLink as Link } from "@/components/site/navigation-link";
import { Mail, MessageCircle, Phone } from "@/components/site/icons";
import { whatsappLink } from "@/lib/format";
import { US_ADMISSIONS } from "@/components/site/chrome";
import { MarketingCookieSettingsLink } from "@/components/site/marketing-cookie-settings-link";
import { splitCompanyLinks } from "@/lib/footer-groups";

const SOCIAL_LABELS = { facebook: "Facebook", instagram: "Instagram", x: "X (Twitter)", youtube: "YouTube", tiktok: "TikTok", trustpilot: "Trustpilot" };

function FooterColumn({ title, items, children }) {
  if (!items?.length && !children) return null;
  return (
    <nav aria-label={`Footer ${title}`} className="footer-column">
      <h2 className="font-sans text-[1.05rem] font-bold tracking-normal text-gold-300">{title}</h2>
      <ul className="mt-2">
        {(items || []).map((item) => (
          <li key={item.href + item.label}>
            <Link href={item.href} prefetch={false} className="footer-link">
              {item.label}
            </Link>
          </li>
        ))}
        {children}
      </ul>
    </nav>
  );
}

// The guides people look up most, one click from every page.
const FREE_GUIDES = [
  { label: "Noorani Qaida: the 17 lessons", href: "/blog/noorani-qaida-lessons" },
  { label: "Juz Amma: all 37 surahs", href: "/blog/juz-amma-surahs" },
  { label: "Tajweed rules for beginners", href: "/blog/tajweed-rules-for-beginners" },
  { label: "Makharij chart", href: "/blog/makharij-explained-for-beginners" },
  { label: "All 30 juz", href: "/blog/how-many-juz-in-the-quran" },
  { label: "Quran stop signs", href: "/blog/quran-stop-signs" },
];

// The main page for each kind of learner, also one click from every page.
const LEARNERS = [
  { label: "Quran classes for kids", href: "/learn/quran-for-kids" },
  { label: "Quran classes for adults", href: "/learn/quran-for-adults" },
  { label: "Classes for new Muslims", href: "/learn/quran-for-reverts" },
  { label: "Female Quran teacher", href: "/learn/female-quran-teacher" },
];

export function SiteFooter({ settings, menus, marketingCookiesEnabled = false }) {
  const identity = settings["site.identity"] ?? {};
  const contact = settings["site.contact"] ?? {};
  const social = settings["site.social"] ?? {};
  const reviews = settings["site.reviews_button"] ?? {};
  // Internal links go straight to the canonical page; the CMS short link is for sharing.
  const reviewPage = "/reviews";
  const wa = whatsappLink(contact.whatsapp, "Assalamu alaikum, I would like to know more about your Quran classes.");
  const year = new Date().getFullYear();
  const socials = Object.entries(social).filter(([, url]) => typeof url === "string" && /^https?:\/\//.test(url));
  const { college, learn, countries } = splitCompanyLinks([...(menus.footer_company || []).filter((i) => i.href !== "/locations" && i.href !== reviewPage), { label: "All countries and cities", href: "/locations" }, ...(reviews.enabled ? [{ label: "Share your experience", href: reviewPage }] : [])]);

  return (
    <footer className="site-footer">
      <figure className="footer-verse page-wrap">
        <blockquote className="contents">
          <p lang="ar" dir="rtl" className="arabic quran-text text-3xl leading-relaxed text-white sm:text-4xl">رَبِّ زِدْنِي عِلْمًا</p>
          <p>“My Lord, increase me in knowledge.”</p>
        </blockquote>
        <figcaption>
          <a href="https://quran.com/20/114" className="inline-flex min-h-11 items-center font-semibold text-gold-300 underline underline-offset-4">Part of Qur’an 20:114</a>
        </figcaption>
      </figure>
      <div className="page-wrap grid gap-10 py-10 sm:py-12 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 lg:col-span-3">
          <Link href="/" prefetch={false} aria-label={`${identity.name ?? "Online Quran College"} — home`} className="footer-brand inline-flex rounded-xl bg-white p-2.5"><img src="/brand/oqc-logo-v3-160.webp" alt={identity.name ?? "Online Quran College"} width={240} height={240} loading="lazy" decoding="async" className="size-20 object-contain" /></Link>
          <p className="mt-5 max-w-sm leading-relaxed text-white/85">{identity.tagline}</p>
          <div className="footer-contact mt-4">
            {contact.email && (
              <a href={`mailto:${contact.email}`} className="footer-contact-link">
                <Mail className="size-4 shrink-0 text-gold-300" aria-hidden="true" /> <span>{contact.email}</span>
              </a>
            )}
            {contact.phone && (
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="footer-contact-link">
                <Phone className="size-4 shrink-0 text-gold-300" aria-hidden="true" /> <span>{contact.phone}</span>
              </a>
            )}
            <a href={`tel:${US_ADMISSIONS.phone}`} className="footer-contact-link">
              <Phone className="size-4 shrink-0 text-gold-300" aria-hidden="true" /> <span>US admissions: {US_ADMISSIONS.display}</span>
            </a>
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="footer-contact-link">
                <MessageCircle className="size-4 shrink-0 text-gold-300" aria-hidden="true" /> WhatsApp
              </a>
            )}
          </div>
        </div>
        {/* One kind of link per column, in rows whose headings line up (31 Dec 2026). Before, three lists were stacked in
            one column and a 20-link "College" column ran far below the short ones beside it. */}
        <div className="footer-navigation min-w-0 lg:col-span-9">
          <FooterColumn title="Courses" items={menus.footer_courses} />
          <FooterColumn title="College" items={college} />
          <FooterColumn title="Learn" items={learn} />
          <FooterColumn title="Free guides" items={FREE_GUIDES} />
          <FooterColumn title="Who we teach" items={LEARNERS} />
          <FooterColumn title="Countries" items={countries} />
          <FooterColumn title="Policies" items={menus.footer_legal}>
            {marketingCookiesEnabled && <li><MarketingCookieSettingsLink /></li>}
          </FooterColumn>
        </div>
      </div>
      <div className="border-t border-gold-300/30">
        <div className="page-wrap flex flex-col gap-2 py-5 text-[0.95rem] text-white/80 lg:flex-row lg:items-center lg:justify-between">
          <p className="min-w-0">
            © {year} {identity.legal_name ?? identity.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6">
            {socials.map(([key, url]) => (
              <a
                key={key}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                {SOCIAL_LABELS[key] ?? key}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
