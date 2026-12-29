"use client";

import Link, { useLinkStatus } from "next/link";
import { useState } from "react";
import { plainChoiceLink } from "@/lib/plain-choice-link";

function PendingNavigation() {
  const { pending } = useLinkStatus();
  if (!pending) return null;
  return <span className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-1 bg-gold-500 motion-safe:animate-pulse" role="status"><span className="sr-only">Loading page…</span></span>;
}

const opensHere = (event) => event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;

// The link for every public page (tests/navigation-link.test.mjs). Native Next.js pending state
// gives feedback on slow navigation while keeping the complete server-rendered page available to
// readers without JavaScript.
export function NavigationLink({ children, href, prefetch, onPointerEnter, onPointerDown, onFocus, onClick, ...props }) {
  const [intent, setIntent] = useState(false);
  // Next's default downloads the page behind every link that scrolls into view: up to 36 requests
  // for one phone visit, and all of them at once for a crawler with a very tall screen.
  // Hover, touch or focus restores Next's own prefetch/cache behavior for the chosen link.
  const enabledPrefetch = prefetch === false ? false : intent ? (prefetch ?? null) : false;
  // Choices for the trial form (country, plan …) join the address on the same signal, before the click arrives.
  const plain = typeof href === "string" ? plainChoiceLink(href) : href;
  const shown = intent ? href : plain;
  return <Link {...props} href={shown} prefetch={enabledPrefetch}
    onPointerEnter={event => { setIntent(true); onPointerEnter?.(event); }}
    onPointerDown={event => { setIntent(true); onPointerDown?.(event); }}
    onFocus={event => { setIntent(true); onFocus?.(event); }}
    onClick={event => {
      onClick?.(event);
      // Some screen readers click without a pointer or focus.
      if (shown !== href && !event.defaultPrevented && opensHere(event)) { event.preventDefault(); window.location.assign(href); }
    }}
  >{children}<PendingNavigation /></Link>;
}
