"use client";

import { useEffect, useState, type ReactNode } from "react";

interface CRTEffectProps {
  children: ReactNode;
  className?: string;
}

export default function CRTEffect({ children, className = "" }: CRTEffectProps) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <div className={`crt-monitor ${className}`}>
      <div className="crt-bezel">
        <div className={`crt-screen ${reducedMotion ? "" : "crt-flicker"}`}>
          {children}
          <div className="crt-scanlines" />
          <div className="crt-vignette" />
        </div>
      </div>
    </div>
  );
}
