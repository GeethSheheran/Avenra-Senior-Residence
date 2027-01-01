"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./gallery.module.css";

const photos = [
  { src: "/images/garden.webp", alt: "A peaceful garden" },
  { src: "/images/room.webp", alt: "A bright and comfortable bedroom" },
  { src: "/images/hero-pool.webp", alt: "The pool and surrounding greenery" },
  { src: "/images/dining.webp", alt: "An inviting dining space" },
  { src: "/images/villa.webp", alt: "The villa and its surroundings" },
  { src: "/images/services/companionship.jpg", alt: "Sharing time and conversation" },
  { src: "/images/services/activities.jpg", alt: "Enjoying activities together" },
  { src: "/images/title-room.webp", alt: "A welcoming place to relax" },
  { src: "/images/services/garden.jpg", alt: "Spending time outdoors" },
  { src: "/images/services/community.jpg", alt: "A welcoming community" },
  { src: "/images/services/nutrition.jpg", alt: "Fresh food and thoughtful nutrition" },
  { src: "/images/services/bedroom.jpg", alt: "A restful bedroom" },
  { src: "/images/services/comfort.jpg", alt: "Comfort and everyday support" },
  { src: "/images/services/movement.jpg", alt: "Staying active with gentle movement" },
  { src: "/images/services/memories.jpg", alt: "Moments of connection" },
];

function GalleryViewer({ initial, onClose }: { initial: number; onClose: () => void }) {
  const [active, setActive] = useState(initial);
  const dialog = useRef<HTMLDialogElement>(null);
  const thumbnails = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    element?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    thumbnails.current?.children[active]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [active]);

  const move = (direction: number) => setActive((index) => (index + direction + photos.length) % photos.length);

  return (
    <dialog ref={dialog} className={styles.viewer} aria-label="Photo gallery" onCancel={onClose}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          move(event.key === "ArrowRight" ? 1 : -1);
        }
      }}>
      <div className={styles.toolbar}>
        <span aria-live="polite">{active + 1} / {photos.length}</span>
        <button type="button" className={styles.control} onClick={onClose} aria-label="Close gallery" autoFocus>×</button>
      </div>
      <div className={styles.stage}>
        <button type="button" className={styles.control} onClick={() => move(-1)} aria-label="Previous image">‹</button>
        <div className={styles.preview}>
          <Image key={photos[active].src} src={photos[active].src} alt={photos[active].alt} fill sizes="90vw" className={styles.previewImage} />
        </div>
        <button type="button" className={styles.control} onClick={() => move(1)} aria-label="Next image">›</button>
      </div>
      <div className={styles.caption} aria-live="polite">{photos[active].alt}</div>
      <div ref={thumbnails} className={styles.thumbnails} aria-label="Choose an image">
        {photos.map((photo, index) => (
          <button type="button" key={photo.src} onClick={() => setActive(index)} aria-label={`View image ${index + 1}: ${photo.alt}`} aria-pressed={active === index}>
            <Image src={photo.src} alt="" fill sizes="96px" />
          </button>
        ))}
      </div>
    </dialog>
  );
}

function galleryImageSizes(index: number) {
  const mobileWidth = index === 0 ? 86 : index === 1 || index === 4 ? 29 : index === 2 || index === 3 ? 58 : 43;
  return `(max-width: 800px) ${mobileWidth}vw, 40vw`;
}

export function GallerySection() {
  const [selected, setSelected] = useState<number | null>(null);
  const [slots, setSlots] = useState(() => Array.from({ length: 9 }, (_, current) => ({ current, previous: current })));
  const [paused, setPaused] = useState(false);
  const grid = useRef<HTMLDivElement>(null);
  const nextSlot = useRef(0);

  useEffect(() => {
    if (selected !== null || paused) return;
    const timer = window.setInterval(() => {
      const element = grid.current;
      if (!element || document.hidden || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const bounds = element.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;
      const available = photos.map((_, index) => index).filter((index) => !slots.some((slot) => slot.current === index));
      const next = available[Math.floor(Math.random() * available.length)];
      const position = nextSlot.current % slots.length;
      nextSlot.current = (position + 1) % slots.length;
      setSlots(slots.map((slot, index) => index === position ? { previous: slot.current, current: next } : slot));
    }, 3000);
    return () => window.clearInterval(timer);
  }, [slots, selected, paused]);

  return (
    <section id="gallery" className={styles.section} aria-labelledby="gallery-heading">
      <div className={styles.container}>
        <header className={styles.heading}>
          <h2 id="gallery-heading">A glimpse of life at Avenra.</h2>
          <button type="button" className={styles.rotationToggle} onClick={() => setPaused(!paused)} aria-pressed={paused}>
            {/* {paused ? "Resume photo rotation" : "Pause photo rotation"} */}
          </button>
        </header>
        <div ref={grid} className={styles.grid}>
          {slots.map((slot, index) => (
            <button type="button" className={styles.tile} key={index} onClick={() => setSelected(slot.current)} aria-label={`View ${photos[slot.current].alt.toLowerCase()}`} aria-haspopup="dialog">
              <Image src={photos[slot.previous].src} alt="" aria-hidden="true" fill sizes={galleryImageSizes(index)} />
              <Image key={slot.current} className={styles.incoming} src={photos[slot.current].src} alt={photos[slot.current].alt} fill sizes={galleryImageSizes(index)}
                onLoad={(event) => { event.currentTarget.dataset.loaded = "true"; }} />
              <span className={styles.zoom} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg></span>
            </button>
          ))}
        </div>
      </div>
      {selected !== null && <GalleryViewer initial={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
