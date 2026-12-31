"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ServicesReveal({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = root.current?.querySelectorAll<HTMLElement>("[data-scroll-reveal]");
    if (!elements || !("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        (entry.target as HTMLElement).dataset.revealState = "visible";
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

    elements.forEach((element) => {
      element.dataset.revealState = "pending";
      observer.observe(element);
    });

    const showAll = () => {
      if (!preference.matches) return;
      observer.disconnect();
      elements.forEach((element) => { delete element.dataset.revealState; });
    };
    preference.addEventListener("change", showAll);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", showAll);
      elements.forEach((element) => { delete element.dataset.revealState; });
    };
  }, []);

  return <div ref={root}>{children}</div>;
}
