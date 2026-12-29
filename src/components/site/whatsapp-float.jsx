"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "@/components/site/icons";
import { admissionsForCountry, admissionsForTimeZone, placeName, trialWhatsAppHref } from "@/lib/admissions-contacts";

// A WhatsApp button on every public page (owner request, 26 Dec 2026: "jab koi click kare to foran WhatsApp khul jaye").
// On a location page the number follows the page's country (US and Australia have their own team) and the message
// names the place; elsewhere the browser time zone picks the number after the first render, so the server HTML
// and the first browser render stay identical. Clicks are counted as contact_click by src/lib/analytics.js.
// The word stands beside the icon on every screen: on phones three round icons looked alike (28 Dec 2026).
// It sits above the chat launcher and the mobile action bar (bottom right), and under the cookie question.
// The trial form and the contact page carry their own WhatsApp link, and a floating button would cover the form.
const HIDDEN_ON = ["/free-trial", "/contact"];

function contactFor(pathname) {
  const [, section, country, city] = (pathname || "").split("/");
  if (section !== "locations" || !country) return null;
  const place = city ? `${placeName(city)}, ${placeName(country)}` : placeName(country);
  return { contact: admissionsForCountry(country), place };
}

export function WhatsAppFloat() {
  const pathname = usePathname();
  const fromPath = contactFor(pathname);
  const [zoneContact, setZoneContact] = useState(null);
  useEffect(() => {
    if (fromPath) return undefined;
    const frame = requestAnimationFrame(() => {
      let zone = "";
      try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch { zone = ""; }
      setZoneContact(admissionsForTimeZone(zone));
    });
    return () => cancelAnimationFrame(frame);
  }, [fromPath]);
  if (HIDDEN_ON.some((path) => pathname === path || pathname?.startsWith(`${path}/`))) return null;
  const contact = fromPath?.contact || zoneContact || admissionsForTimeZone("");
  const href = trialWhatsAppHref(contact, fromPath?.place);
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-cta-placement="whatsapp_float"
      aria-label={`Message us on WhatsApp, ${contact.display}`}
      className="whatsapp-float fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] right-[calc(1rem+env(safe-area-inset-right))] z-[60] inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-[#0C6C0C] px-3.5 text-sm font-semibold text-white shadow-lg ring-1 ring-black/10 transition-colors hover:bg-[#0D4A1C] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold-300 sm:h-12 sm:gap-2 sm:px-4 sm:text-[0.95rem] print:hidden"
    >
      <MessageCircle className="size-5" aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
