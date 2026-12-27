"use client";

import type { SyntheticEvent } from "react";
import styles from "./site-footer.module.css";

function setPlaybackSpeed(event: SyntheticEvent<HTMLVideoElement>) {
  event.currentTarget.defaultPlaybackRate = 0.5;
  event.currentTarget.playbackRate = 0.5;
}

export function FooterVideo() {
  return (
    <video
      src="/images/footerVideo.mp4"
      className={styles.sceneMedia}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
      onLoadedMetadata={setPlaybackSpeed}
      onPlay={setPlaybackSpeed}
    />
  );
}
