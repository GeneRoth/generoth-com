"use client";

import { useEffect } from "react";
import { isProductionHost } from "@/lib/site";

type Gtag = (command: "event", name: string, params: Record<string, string>) => void;

// Sends a GA4 "email_click" event when someone clicks an email (mailto:) link.
// It records intent to make contact, not a completed inquiry. tel: links are
// also recorded as "phone_click" in case a phone number is added later.
export default function LeadTracking() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const href = (e.target as Element | null)?.closest?.("a")?.getAttribute("href") ?? "";
      const name = href.startsWith("mailto:") ? "email_click" : href.startsWith("tel:") ? "phone_click" : null;
      if (!name || !isProductionHost(window.location.hostname)) return;
      const gtag = (window as unknown as { gtag?: Gtag }).gtag;
      gtag?.("event", name, { page_path: window.location.pathname });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
