"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { createAnalyticsController, isAnalyticsHost } from "@/lib/analytics";
import { mountGooglePreferences, whenIdle } from "../../../public/assets/google-consent.js";

// The browser keeps its page-speed entries, so the code that reads them can wait until the page is idle (25 Dec 2026).
const WebVitals = dynamic(() => import("./web-vitals"), { ssr: false });

export function WebsiteAnalytics({ config }) {
  const pathname = usePathname();
  const controller = useRef(null);
  const [measuring, setMeasuring] = useState(false);
  useEffect(() => {
    if (!config.enabled || config.mode === "off" || !isAnalyticsHost(window.location.hostname)) return;

    const adapter = createAnalyticsController(window, config);
    controller.current = adapter;
    const removePreferences = mountGooglePreferences(window, choice => {
      adapter.setConsent(choice.analytics, choice.advertising, choice.conversions);
      adapter.pageView(window.location.href);
    });
    whenIdle(window, () => setMeasuring(true));

    return () => {
      removePreferences();
      adapter.destroy();
      controller.current = null;
    };
  }, [config]);
  useEffect(() => { controller.current?.pageView(pathname); }, [pathname]);

  const reportWebVital = useCallback(metric => controller.current?.webVital(metric), []);
  return measuring ? <WebVitals report={reportWebVital} /> : null;
}
