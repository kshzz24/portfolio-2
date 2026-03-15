"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { meta } from "@/lib/data";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function useScramble(finalText: string, delay = 0, duration = 900) {
  const [display, setDisplay] = useState(finalText);

  useEffect(() => {
    let start: number | null = null;
    let raf: number;

    const timer = setTimeout(() => {
      const tick = (ts: number) => {
        if (!start) start = ts;
        const progress = Math.min((ts - start) / duration, 1);
        const resolved = Math.floor(progress * finalText.length);

        const chars = finalText.split("").map((ch, i) => {
          if (ch === " ") return " ";
          if (i < resolved) return ch;
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        });
        setDisplay(chars.join(""));

        if (progress < 1) raf = requestAnimationFrame(tick);
        else setDisplay(finalText);
      };
      raf = requestAnimationFrame(tick);
    }, delay);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [finalText, delay, duration]);

  return display;
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
});

export default function Hero() {
  const firstName = useScramble(meta.firstName.toUpperCase(), 400, 800);
  const lastName = useScramble(meta.lastName.toUpperCase(), 700, 800);

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Dot grid background */}
      <div className="absolute inset-0 dot-grid opacity-30" />

      {/* Gradient orb */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20 blur-[120px] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgb(var(--accent-primary)), rgb(var(--accent-tertiary)), transparent 70%)",
        }}
      />

      <div className="section-container relative z-10 py-32">
        {/* Name display */}
        <div className="mb-8" aria-label={meta.name}>
          <div className="overflow-hidden">
            <motion.h1
              className="font-display text-[clamp(3rem,10vw,8rem)] font-bold leading-[0.9] tracking-tight text-text-primary"
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
            >
              {firstName}
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.h1
              className="font-display text-[clamp(3rem,10vw,8rem)] font-bold leading-[0.9] tracking-tight gradient-text"
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.9, delay: 0.4, ease: [0.76, 0, 0.24, 1] }}
            >
              {lastName}
            </motion.h1>
          </div>
        </div>

        {/* Tagline */}
        <motion.p
          className="font-body text-lg md:text-xl text-text-muted max-w-xl leading-relaxed"
          {...fadeUp(1.0)}
        >
          {meta.tagline}
        </motion.p>

        {/* CTAs */}
        <motion.div className="flex flex-wrap gap-4 mt-10" {...fadeUp(1.2)}>
          <a
            href="#projects"
            data-hover
            className="font-display text-sm px-6 py-3 rounded-full bg-accent-primary text-bg font-medium btn-glow transition-all hover:scale-[1.02] shadow-elevated"
          >
            View Projects
          </a>
          <a
            href="#contact"
            data-hover
            className="font-display text-sm px-6 py-3 rounded-full border border-border text-text-primary hover:border-accent-primary hover:text-accent-primary transition-all"
          >
            Get in Touch
          </a>
          <a
            href={meta.resumeUrl}
            download
            data-hover
            className="font-display text-sm px-6 py-3 text-text-muted hover:text-accent-tertiary transition-colors"
          >
            Resume &darr;
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="font-mono text-[10px] uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
