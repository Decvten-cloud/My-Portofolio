"use client";

import { useEffect } from "react";

/**
 * Marks every [data-reveal] element as visible the first time it scrolls into view.
 * The CSS hides nothing until data-motion is set here, so if this script never
 * runs the whole page still shows.
 */
export default function RevealOnScroll() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-visible", "");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px" }
    );

    document.querySelectorAll("[data-reveal]").forEach((element) => {
      // Already on screen: keep it visible rather than hiding and re-showing it.
      const { top, bottom } = element.getBoundingClientRect();
      if (top < window.innerHeight && bottom > 0) {
        element.setAttribute("data-visible", "");
      } else {
        observer.observe(element);
      }
    });
    document.documentElement.setAttribute("data-motion", "");

    return () => observer.disconnect();
  }, []);

  return null;
}
