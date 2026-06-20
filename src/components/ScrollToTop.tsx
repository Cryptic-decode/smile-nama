"use client";

import { useEffect } from "react";

/**
 * Scrolls to the top of the page on mount (handles browser reloads
 * where the browser would otherwise restore the previous scroll position).
 */
export function ScrollToTop() {
  useEffect(() => {
    // Force scroll to top immediately on mount (catches browser reloads)
    window.scrollTo(0, 0);
  }, []);

  return null;
}
