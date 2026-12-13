"use client";

import { useEffect } from "react";

export default function HashScroll() {
  useEffect(() => {
    const scrollToHash = () => {
      const label = decodeURIComponent(window.location.hash.replace(/^#/, ""));
      if (!label) return;
      document
        .querySelector(`[data-section-label="${CSS.escape(label)}"]`)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, []);

  return null;
}
