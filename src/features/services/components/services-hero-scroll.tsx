"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "../services-page.module.css";

export function ServicesHeroScroll({ children }: { children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = stage.current;
    const hero = element?.querySelector<HTMLElement>("header");
    const content = element?.querySelector<HTMLElement>("[data-hero-content]");
    if (!element || !hero || !content) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 801px)");
    let frame = 0;
    let enabled = false;
    let distance = 1;
    let top = 0;
    let fit = 1;

    const update = () => {
      frame = 0;
      if (!enabled) return;
      const progress = Math.max(0, (top - element.getBoundingClientRect().top) / distance);
      const smooth = (value: number) => value * value * (3 - 2 * value);
      // Move the content, expand white, and fade the image on the same scroll curve.
      const expansion = smooth(Math.min(1, progress / .4));
      // Continue shrinking while the following section slides over the pinned hero.
      const zoom = smooth(Math.max(0, Math.min(1, (progress - .7) / 1.1)));
      element.style.setProperty("--hero-centering", String(expansion));
      element.style.setProperty("--hero-panel-width", `${50 + 50 * expansion}%`);
      element.style.setProperty("--hero-image-opacity", String(1 - expansion));
      element.style.setProperty("--hero-copy-offset", `${50 * expansion}%`);
      element.style.setProperty("--hero-copy-scale", String(fit * (1 - .24 * zoom)));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const measure = () => {
      element.removeAttribute("data-pinned");
      top = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-height"));
      const available = window.innerHeight - top;
      enabled = desktop.matches && !motion.matches;
      if (enabled) {
        // Fit the entire composition instead of disabling the effect on short screens.
        const contentHeight = Math.max(available, hero.offsetHeight);
        fit = Math.min(1, available / contentHeight);
        distance = available * 1.25;
        element.style.setProperty("--hero-height", `${available}px`);
        element.style.setProperty("--hero-content-height", `${contentHeight}px`);
        element.style.setProperty("--hero-content-top", `${(available - contentHeight) / 2}px`);
        element.style.setProperty("--hero-travel", `${distance}px`);
        element.dataset.pinned = "true";
      } else {
        element.style.removeProperty("--hero-panel-width");
        element.style.removeProperty("--hero-copy-scale");
        element.style.removeProperty("--hero-copy-offset");
        element.style.removeProperty("--hero-image-opacity");
        content.inert = false;
        content.removeAttribute("aria-hidden");
      }
      schedule();
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    motion.addEventListener("change", measure);
    desktop.addEventListener("change", measure);
    let disposed = false;
    document.fonts.ready.then(() => { if (!disposed) measure(); });
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      motion.removeEventListener("change", measure);
      desktop.removeEventListener("change", measure);
      element.removeAttribute("data-pinned");
      content.inert = false;
      content.removeAttribute("aria-hidden");
    };
  }, []);

  return <div ref={stage} className={styles.heroStage}>{children}</div>;
}
