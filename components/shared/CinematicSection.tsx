"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface CinematicSectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  disableFadeOut?: boolean;
}

export default function CinematicSection({
  children,
  className,
  id,
  disableFadeOut = false,
}: CinematicSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(
    scrollYProgress,
    disableFadeOut ? [0, 0.15, 1] : [0, 0.15, 0.85, 1],
    disableFadeOut ? [0, 1, 1] : [0, 1, 1, 0]
  );
  const y = useTransform(
    scrollYProgress,
    disableFadeOut ? [0, 0.15, 1] : [0, 0.15, 0.85, 1],
    disableFadeOut ? [60, 0, 0] : [60, 0, 0, -60]
  );
  const scale = useTransform(
    scrollYProgress,
    disableFadeOut ? [0, 0.15, 1] : [0, 0.15, 0.85, 1],
    disableFadeOut ? [0.97, 1, 1] : [0.97, 1, 1, 0.97]
  );

  return (
    <motion.div
      ref={ref}
      id={id}
      style={prefersReducedMotion ? { opacity } : { opacity, y, scale }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
