"use client";

import Image from "next/image";
import { useState } from "react";
import type { CareService } from "../content";
import styles from "../services.module.css";

export function ServiceCard({ service, number }: { service: CareService; number: number }) {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <article
      id={service.id}
      className={styles.card}
      aria-labelledby={`${service.id}-title`}
      data-preview-open={previewOpen}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setPreviewOpen(true); }}
      onPointerLeave={(event) => { if (event.pointerType === "mouse") setPreviewOpen(false); }}
      onKeyDown={(event) => { if (event.key === "Escape") setPreviewOpen(false); }}
    >
      <h3 id={`${service.id}-title`}>
        <button
          type="button"
          className={styles.trigger}
          aria-expanded={previewOpen}
          aria-controls={`${service.id}-preview`}
          onClick={() => setPreviewOpen((open) => !open)}
          onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) setPreviewOpen(true); }}
          onBlur={() => setPreviewOpen(false)}
        >
          <span className={styles.number} aria-hidden="true">{String(number).padStart(2, "0")}</span>
          <span>{service.title}</span>
          <span className={styles.indicator} aria-hidden="true">+</span>
        </button>
      </h3>
      <p>{service.description}</p>
      <div id={`${service.id}-preview`} className={styles.image} aria-hidden={!previewOpen}>
        <Image src={service.image} alt={`Illustrative photograph for ${service.title.toLowerCase()}`} fill sizes="(max-width: 700px) 86vw, 320px" />
      </div>
    </article>
  );
}
