"use client";

import Image from "next/image";
import Link from "next/link";
import { serviceHref } from "../content";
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
        <Link href={serviceHref(service.id)} className={styles.trigger}
          onFocus={() => setPreviewOpen(true)} onBlur={() => setPreviewOpen(false)}>
          <span className={styles.number} aria-hidden="true">{String(number).padStart(2, "0")}</span>
          <span>{service.title}</span>
          <svg className={styles.indicator} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path className={styles.plus} d="M4 12h16M12 4v16" />
            <path className={styles.arrow} d="M5 19 19 5M5 5h14v14" />
          </svg>
        </Link>
      </h3>
      <p>{service.description}</p>
      <div id={`${service.id}-preview`} className={styles.image} aria-hidden={!previewOpen}>
        <Image src={service.image} alt={`Illustrative photograph for ${service.title.toLowerCase()}`} fill sizes="(max-width: 700px) 86vw, 320px" />
      </div>
    </article>
  );
}
