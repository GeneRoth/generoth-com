"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PRIMARY_NAV, SECONDARY_NAV } from "@/lib/site";

// Phone menu built on a native <details> element, so it still opens and works
// without JavaScript. Once hydrated, React owns the open state: the summary's
// click (mouse, Enter, or Space) toggles it, and it closes when a link is
// chosen (including the current page), when the route changes (including Back
// and Forward), and on Escape. The browser's "toggle" event is not used,
// because Chrome can skip it after the menu has been closed programmatically.
export default function MobileNav() {
  const summaryRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close on any route change, adjusting state during render rather than in
  // an effect: https://react.dev/learn/you-might-not-need-an-effect
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  // Closing from inside the menu: move focus to the Menu button first, so it
  // never sits on a link that is about to be hidden.
  const closeAndRefocus = () => {
    if (summaryRef.current?.parentElement?.contains(document.activeElement)) summaryRef.current.focus();
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      summaryRef.current?.focus();
      setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const links = (items: readonly { label: string; href: string }[]) =>
    items.map((item) => (
      <li key={item.href}>
        <Link href={item.href} onClick={closeAndRefocus}>
          {item.label}
        </Link>
      </li>
    ));

  return (
    <details className="nav-mobile" open={open}>
      <summary
        ref={summaryRef}
        aria-label="Menu"
        aria-expanded={open}
        onClick={(e) => {
          e.preventDefault();
          setOpen((v) => !v);
        }}
      >
        <span className="nav-mobile-label">Menu</span>
      </summary>
      <nav aria-label="Main">
        <p className="nav-mobile-heading">How I help</p>
        <ul>{links(PRIMARY_NAV)}</ul>
        <ul className="nav-mobile-secondary">{links(SECONDARY_NAV)}</ul>
      </nav>
    </details>
  );
}
