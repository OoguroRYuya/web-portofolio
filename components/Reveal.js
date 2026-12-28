"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Fades in [data-reveal] blocks once. Only blocks still below the fold are hidden,
// and only after hydration, so the page stays readable without JavaScript.
export default function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue;
        entry.target.dataset.reveal = "in";
        observer.unobserve(entry.target);
      }
    });
    for (const el of document.querySelectorAll("[data-reveal]")) {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.dataset.reveal = "wait";
        observer.observe(el);
      }
    }
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
