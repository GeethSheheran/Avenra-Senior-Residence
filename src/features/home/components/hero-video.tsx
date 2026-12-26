"use client";

import type { SyntheticEvent } from "react";

const SLOW_SECTION_END = 4;
const INTRO_PLAYBACK_RATE = 0.6;

function syncPlaybackRate(event: SyntheticEvent<HTMLVideoElement>) {
  const video = event.currentTarget;
  const rate = video.currentTime < SLOW_SECTION_END ? INTRO_PLAYBACK_RATE : 1;
  if (video.playbackRate !== rate) video.playbackRate = rate;
}

export function HeroVideo() {
  return (
    <video
      src="/images/Architectural_walkthrough_video_…_c6ec1a99.mp4"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      onLoadedMetadata={syncPlaybackRate}
      onPlay={syncPlaybackRate}
      onTimeUpdate={syncPlaybackRate}
      onSeeking={syncPlaybackRate}
    />
  );
}
