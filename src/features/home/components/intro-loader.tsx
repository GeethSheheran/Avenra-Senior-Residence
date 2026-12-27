"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { photographs } from "../content";
import styles from "../home.module.css";

export function IntroLoader() {
  const [active, setActive] = useState(true);
  const [progress, setProgress] = useState(0);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame: number;
    function updateProgress() {
      const animation = progressRef.current?.getAnimations()[0];
      const fraction = animation?.effect?.getComputedTiming().progress ?? 0;
      setProgress(Math.round(fraction * 100));
      if (fraction < 1) frame = requestAnimationFrame(updateProgress);
    }
    frame = requestAnimationFrame(updateProgress);
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
<div className={styles["intro"]} aria-hidden="true" data-intro-active={active} onAnimationEnd={(event) => { if (event.target === event.currentTarget) setActive(false); }}>
          <svg className={styles["intro-ribbon"]} viewBox="0 0 1720 1000" preserveAspectRatio="none" fill="none">
            <path pathLength="1" d="M-50 325C270 485 640 545 934 545C1110 545 1218 504 1170 416C1147 374 1067 358 1005 349C948 340 914 355 910 383C889 474 1244 505 1770 488" />
          </svg>
          <div className={styles["intro-images"]}>
            {photographs.map((photo, index) => (
              <div className={`${styles["intro-image"]} ${styles[`intro-image-${index + 1}`]}`} key={photo.src}>
                <Image src={photo.src} alt="" fill sizes="(max-width: 600px) 23vw, 17vw" preload unoptimized />
              </div>
            ))}
          </div>
          <div className={styles["intro-progress"]}><div className={styles["intro-track"]}><span ref={progressRef} /></div><p>{progress}%</p></div>
        </div>
  );
}
