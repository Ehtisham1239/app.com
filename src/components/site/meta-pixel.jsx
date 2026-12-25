"use client";

import { useEffect, useRef, useState } from "react";
import { NavigationLink as Link } from "@/components/site/navigation-link";
import { isAnalyticsHost } from "@/lib/analytics";
import { coversMainButton, createMetaPixelController, readMetaPixelConsent, saveMetaPixelConsent } from "@/lib/meta-pixel";

const TRIAL_BUTTONS = 'main a[href^="/free-trial"], main button[type="submit"]';

// Consent-gated Meta Pixel (owner decision, 19 Nov 2026). Only the production host is tracked.
// Reopen the choice from anywhere with: window.dispatchEvent(new Event("oqc:open-marketing-preferences")).
export function MetaPixel({ pixelId }) {
  const controller = useRef(null);
  const [ask, setAsk] = useState(false);
  useEffect(() => {
    if (!pixelId || !isAnalyticsHost(window.location.hostname)) return;
    controller.current = createMetaPixelController(window, pixelId);
    const saved = readMetaPixelConsent(window);
    if (saved === "granted") controller.current.grant();
    // The trial button of the first screen stays free (25 Dec 2026): on small phones the question waits for a scroll.
    const stopWaiting = () => window.removeEventListener("scroll", askWhenClear);
    const reopen = () => { stopWaiting(); setAsk(true); };
    function askWhenClear() {
      const covered = [...document.querySelectorAll(TRIAL_BUTTONS)].some((button) => {
        const { top, bottom } = button.getBoundingClientRect();
        return coversMainButton({ width: window.innerWidth, height: window.innerHeight, top, bottom });
      });
      if (!covered) reopen();
    }
    const timer = saved === null ? window.setTimeout(askWhenClear, 0) : undefined;
    if (saved === null) window.addEventListener("scroll", askWhenClear, { passive: true });
    window.addEventListener("oqc:open-marketing-preferences", reopen);
    return () => {
      window.clearTimeout(timer); stopWaiting(); window.removeEventListener("oqc:open-marketing-preferences", reopen);
      controller.current?.revoke(); controller.current = null;
    };
  }, [pixelId]);
  if (!ask) return null;
  const choose = (value) => {
    saveMetaPixelConsent(window, value);
    if (value === "granted") controller.current?.grant(); else controller.current?.revoke();
    setAsk(false);
  };
  return (
    <section aria-label="Marketing cookies" className="marketing-question fixed inset-x-0 bottom-0 z-[70] border-t border-[#0D4A1C]/20 bg-white px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 shadow-lg sm:left-auto sm:right-4 sm:bottom-4 sm:max-w-sm sm:rounded-xl sm:border sm:p-4">
      <p className="text-[0.8125rem] leading-[1.15rem] text-slate-800 sm:text-sm">
        May we use Meta (Facebook, Instagram) cookies to measure our ads? The site works without them.
      </p>
      <div className="mt-2 flex items-center gap-2 sm:mt-3">
        <button type="button" onClick={() => choose("granted")} className="min-h-9 rounded-lg bg-[#0C6C0C] px-4 text-sm font-semibold text-white">Accept</button>
        <button type="button" onClick={() => choose("denied")} className="min-h-9 rounded-lg border border-slate-300 px-4 text-sm font-semibold text-slate-800">Decline</button>
        <Link href="/privacy-policy" className="ml-auto inline-flex min-h-9 items-center text-[0.8125rem] font-medium text-[#0C6C0C] underline">Privacy policy</Link>
      </div>
    </section>
  );
}
