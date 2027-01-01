"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { CareService } from "../content";
import { ServiceCard } from "./service-card";
import styles from "../services.module.css";

export function ServiceCarousel({ services, contained = false }: { services: readonly CareService[]; contained?: boolean }) {
  const id = useId();
  const viewport = useRef<HTMLDivElement>(null);
  const group = useRef<HTMLDivElement>(null);
  const interacting = useRef(false);
  const [active, setActive] = useState(0);

  const move = useCallback((direction: number) => {
    const element = viewport.current;
    const cards = group.current;
    if (!element || !cards) return;
    const step = cards.scrollWidth / services.length;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (direction < 0 && element.scrollLeft < 1) element.scrollLeft = cards.scrollWidth;
    element.scrollTo({
      left: (Math.round(element.scrollLeft / step) + direction) * step,
      behavior: reduced ? "instant" : "smooth",
    });
  }, [services.length]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const element = viewport.current;
      if (!element || interacting.current || document.hidden ||
        window.matchMedia("(max-width: 800px), (prefers-reduced-motion: reduce)").matches) return;
      const bounds = element.getBoundingClientRect();
      if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
      move(1);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [move]);


  return (
      <div className={`${styles.carousel} ${contained ? styles.containedCarousel : ""}`}
        onMouseEnter={() => { interacting.current = true; }}
        onMouseLeave={(event) => { interacting.current = event.currentTarget.contains(document.activeElement); }}
        onFocusCapture={() => { interacting.current = true; }}
        onBlurCapture={(event) => { interacting.current = event.currentTarget.contains(event.relatedTarget) || event.currentTarget.matches(":hover"); }}>
        <div ref={viewport} id={id} className={styles.viewport}
          onScroll={() => {
            const element = viewport.current;
            const cards = group.current;
            if (!element || !cards || window.matchMedia("(max-width: 800px)").matches) return;
            const cycle = cards.scrollWidth;
            if (element.scrollLeft >= cycle) element.scrollTo({ left: element.scrollLeft - cycle, behavior: "instant" });
            setActive(Math.round(element.scrollLeft / (cycle / services.length)) % services.length);
          }}>
          <div ref={group} className={styles.group}>
            {services.map((service) => <ServiceCard key={service.id} service={service} />)}
          </div>
          <div className={`${styles.group} ${styles.duplicates}`} aria-hidden="true">
            {services.map((service) => <ServiceCard key={service.id} service={service} duplicate />)}
          </div>
        </div>
        <div className={styles.controls}>
          <div className={styles.progress} aria-hidden="true"><span style={{ width: `${100 / services.length}%`, transform: `translateX(${active * 100}%)` }} /></div>
          <span className={styles.count}>{String(active + 1).padStart(2, "0")} / {services.length}</span>
          <button type="button" className={styles.arrow} onClick={() => move(-1)} aria-label="Previous service" aria-controls={id}>
            <svg viewBox="0 0 32 24" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true"><path d="M28 12H4m8-8-8 8 8 8" /></svg>
          </button>
          <button type="button" className={styles.arrow} onClick={() => move(1)} aria-label="Next service" aria-controls={id}>
            <svg viewBox="0 0 32 24" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true"><path d="M4 12h24m-8-8 8 8-8 8" /></svg>
          </button>
        </div>
      </div>
  );
}
