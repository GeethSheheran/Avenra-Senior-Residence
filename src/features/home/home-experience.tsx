"use client";

import { useState } from "react";
import { IntroLoader } from "./components/intro-loader";
import { HeroSection } from "./components/hero-section";
import { DiscoverSection } from "./components/discover-section";

export default function HomeExperience() {
  const [replay, setReplay] = useState(0);
  function replayIntro() {
    window.scrollTo({ top: 0, behavior: "instant" });
    setReplay((value) => value + 1);
  }
  return (
    <main id="main-content">
      <div key={replay}><IntroLoader /><HeroSection /></div>
      <DiscoverSection onReplay={replayIntro} />
    </main>
  );
}
