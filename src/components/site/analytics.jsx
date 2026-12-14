"use client";

import { useCallback, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useReportWebVitals } from "next/web-vitals";
import { createAnalyticsController, isAnalyticsHost } from "@/lib/analytics";
import { mountGooglePreferences } from "../../../public/assets/google-consent.js";

export function WebsiteAnalytics({ config }) {
  const pathname = usePathname();
  const controller = useRef(null);
  useEffect(() => {
    if (!config.enabled || config.mode === "off" || !isAnalyticsHost(window.location.hostname)) return;

    const adapter = createAnalyticsController(window, config);
    controller.current = adapter;
    const removePreferences = mountGooglePreferences(window, choice => {
      adapter.setConsent(choice.analytics, choice.advertising, choice.conversions);
      adapter.pageView(window.location.href);
    });

    return () => {
      removePreferences();
      adapter.destroy();
      controller.current = null;
    };
  }, [config]);
  useEffect(() => { controller.current?.pageView(pathname); }, [pathname]);

  const reportWebVital = useCallback(metric => controller.current?.webVital(metric), []);
  useReportWebVitals(reportWebVital);
  return null;
}
