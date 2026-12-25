"use client";

import { useReportWebVitals } from "next/web-vitals";

/** Reports real page-speed numbers. Loaded by analytics.jsx once the page is idle. */
export default function WebVitals({ report }) {
  useReportWebVitals(report);
  return null;
}
