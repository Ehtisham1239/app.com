"use client";
import { useEffect } from "react";

// On phones the chat launcher floats over the right edge of the page. While a form is on the screen it lay on the fields and
// on the send button (seen on /free-trial, 28 Dec 2026), so it steps aside until the form is scrolled away. The rule that
// hides it is in globals.css (html[data-form-on-screen]); the form offers WhatsApp in the meantime.
export function useQuietChat(formRef) {
  useEffect(() => {
    const form = formRef.current;
    if (!form || typeof IntersectionObserver === "undefined") return undefined;
    const root = document.documentElement;
    const observer = new IntersectionObserver(([entry]) => root.toggleAttribute("data-form-on-screen", entry.isIntersecting));
    observer.observe(form);
    return () => { observer.disconnect(); root.removeAttribute("data-form-on-screen"); };
  }, [formRef]);
}
