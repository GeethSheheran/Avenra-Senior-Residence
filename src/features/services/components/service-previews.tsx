"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { careServices, serviceHref } from "../content";
import styles from "../services-page.module.css";

export function ServicePreviews() {
  const [sequence, setSequence] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    observer.observe(element);
    const timer = window.setInterval(() => {
      if (!visible || document.hidden || element.matches(":hover, :focus-within") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      setSequence((value) => value + 1);
    }, 5000);
    return () => { observer.disconnect(); window.clearInterval(timer); };
  }, []);

  return (
    <div ref={root} className={styles.previews} role="region" aria-label="Featured care services">
      <div className={styles.previewStack}>
        {careServices.map((service, index) => {
          const depth = (sequence - index + careServices.length) % careServices.length;
          const visited = sequence >= index;
          const position = visited && depth <= 3 ? depth : -1;
          return (
          <Link key={service.id} href={serviceHref(service.id)} className={styles.previewCard} data-depth={position} aria-hidden={position !== 0} inert={position !== 0}>
            <div className={styles.previewImage}><Image src={service.image} alt="" fill sizes="110px" /></div>
            <div className={styles.previewCopy}>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
            </div>
          </Link>
        );
        })}
      </div>

    </div>
  );
}
