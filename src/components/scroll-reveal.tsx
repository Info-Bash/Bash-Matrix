"use client";

import { useEffect } from "react";

/**
 * Reveals [data-reveal] elements once as they scroll into view.
 * Content is only hidden by this script, so it stays visible if JavaScript fails.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const show = (el: Element) => el.setAttribute("data-reveal-state", "shown");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          show(entry.target);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const elements = document.querySelectorAll("[data-reveal]");
    for (const el of elements) {
      // Anything already on screen stays put, which avoids a flash on load
      if (el.getBoundingClientRect().top < innerHeight) continue;
      el.setAttribute("data-reveal-state", "hidden");
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
      elements.forEach((el) => el.removeAttribute("data-reveal-state"));
    };
  }, []);

  return null;
}
