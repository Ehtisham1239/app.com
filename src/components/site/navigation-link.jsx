"use client";

import Link, { useLinkStatus } from "next/link";
import { useState } from "react";

function PendingNavigation() {
  const { pending } = useLinkStatus();
  if (!pending) return null;
  return <span className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-1 bg-gold-500 motion-safe:animate-pulse" role="status"><span className="sr-only">Loading page…</span></span>;
}

// The trial form with fields filled in from the address is still the /free-trial page. Search engines
// were fetching one copy per country, city, plan and course, so those links ask them not to follow.
const isPrefilledTrial = (href) => typeof href === "string" && href.startsWith("/free-trial?");

// The link for every public page (tests/navigation-link.test.mjs). Native Next.js pending state
// gives feedback on slow navigation while keeping the complete server-rendered page available to
// readers without JavaScript.
export function NavigationLink({ children, prefetch, rel, onPointerEnter, onFocus, ...props }) {
  const [intent, setIntent] = useState(false);
  // Next's default downloads the page behind every link that scrolls into view: up to 36 requests
  // for one phone visit, and all of them at once for a crawler with a very tall screen.
  // Hover, touch or focus restores Next's own prefetch/cache behavior for the chosen link.
  const enabledPrefetch = prefetch === false ? false : intent ? (prefetch ?? null) : false;
  return <Link {...props} rel={rel ?? (isPrefilledTrial(props.href) ? "nofollow" : undefined)} prefetch={enabledPrefetch}
    onPointerEnter={event => { setIntent(true); onPointerEnter?.(event); }}
    onFocus={event => { setIntent(true); onFocus?.(event); }}
  >{children}<PendingNavigation /></Link>;
}
