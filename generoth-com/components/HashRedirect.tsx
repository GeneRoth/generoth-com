"use client";

import { useEffect } from "react";

// Old single-page anchors. Fragments never reach the server, so these can only
// be handled in the browser.
const LEGACY_ANCHORS: Record<string, string> = {
  "#services": "/services",
  "#about": "/about",
  "#contact": "/contact",
  "#portfolio": "/projects",
};

export default function HashRedirect() {
  useEffect(() => {
    const target = LEGACY_ANCHORS[window.location.hash.toLowerCase()];
    if (target) window.location.replace(target);
  }, []);
  return null;
}
