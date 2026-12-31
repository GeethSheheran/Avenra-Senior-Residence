"use client";

import { useEffect, useState, type ReactNode } from "react";
import { IntroLoader } from "./intro-loader";

export function HomeEntrance({ children }: { children: ReactNode }) {
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      const reloadedHome = navigation?.type === "reload" && new URL(navigation.name).pathname === "/";
      const alreadyShown = document.documentElement.dataset.homeIntroShown === "true";
      document.documentElement.dataset.homeIntroShown = "true";
      if (reloadedHome && !alreadyShown && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setShowIntro(true);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div key={showIntro ? "reload" : "navigation"} data-home-intro={showIntro}>
      {showIntro && <IntroLoader />}
      {children}
    </div>
  );
}
