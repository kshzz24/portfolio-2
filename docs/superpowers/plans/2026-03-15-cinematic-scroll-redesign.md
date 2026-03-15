# Cinematic Scroll Portfolio Redesign — Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the portfolio into a GTA VI-inspired cinematic scroll experience with seamless transitions, image-based section backgrounds, and selective Aceternity effects.

**Architecture:** Remove the global R3F 3D scene. Add a `CinematicSection` wrapper using framer-motion `useScroll`/`useTransform` for seamless crossfade transitions. Each section gets its own background (real images or Aceternity effects). Hero uses a GTA VI text-mask cutout effect.

**Tech Stack:** Next.js 15, TypeScript, Tailwind CSS 3, Framer Motion 11, HTML Canvas (custom sparkles)

**Spec:** `docs/superpowers/specs/2026-03-15-cinematic-scroll-redesign.md`

---

## Chunk 1: Global Infrastructure

### Task 1: Remove 3D Scene & R3F Dependencies

**Files:**
- Delete: `components/three/Scene.tsx`
- Modify: `app/page.tsx`
- Modify: `package.json`

- [ ] **Step 1: Remove Scene from page.tsx**

Replace the entire file:

```tsx
// app/page.tsx
"use client";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";
import GitHubHeatmap from "@/components/sections/GitHubHeatmap";
import Footer from "@/components/shared/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <GitHubHeatmap />
      <Experience />
      <Projects />
      <Skills />
      <Achievements />
      <Contact />
      <Footer />
    </main>
  );
}
```

- [ ] **Step 2: Delete Scene.tsx**

```bash
rm components/three/Scene.tsx
rmdir components/three 2>/dev/null || true
```

- [ ] **Step 3: Remove R3F packages**

```bash
cd C:/Users/hp/OneDrive/Desktop/portfolio-kshzz24/nextjs-portfolio
npm uninstall @react-three/fiber @react-three/drei three @types/three
```

- [ ] **Step 4: Verify build**

```bash
npm run build
```
Expected: Build succeeds with no R3F import errors.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "chore: remove 3D scene and R3F dependencies"
```

---

### Task 2: Update globals.css — Hide Scrollbar & Remove scroll-behavior

**Files:**
- Modify: `app/globals.css`

- [ ] **Step 1: Update CSS**

In `app/globals.css`, make these changes:

1. Remove `scroll-behavior: smooth;` from the `html` rule.
2. Replace the scrollbar section (lines 44-57) with scrollbar-hiding rules.

The `html` block becomes:
```css
html {
  scrollbar-width: none;
}
```

Replace the entire scrollbar section:
```css
/* Scrollbar — hidden for cinematic feel */
html::-webkit-scrollbar {
  display: none;
}
```

Remove these rules entirely:
- `::-webkit-scrollbar` (the old 6px width one)
- `::-webkit-scrollbar-track`
- `::-webkit-scrollbar-thumb`
- `::-webkit-scrollbar-thumb:hover`

- [ ] **Step 2: Verify dev server**

```bash
npm run dev
```
Expected: Site loads, no scrollbar visible, still scrollable.

- [ ] **Step 3: Commit**

```bash
git add app/globals.css
git commit -m "style: hide scrollbar and remove scroll-behavior smooth"
```

---

### Task 3: Create CinematicSection Wrapper

**Files:**
- Create: `components/shared/CinematicSection.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Create CinematicSection component**

```tsx
// components/shared/CinematicSection.tsx
"use client";

import { useRef } from "react";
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
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

  // Respect prefers-reduced-motion: only fade, no parallax/scale
  if (prefersReducedMotion) {
    return (
      <motion.div
        ref={ref}
        id={id}
        style={{ opacity }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      id={id}
      style={{ opacity, y, scale }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 2: Wrap sections in page.tsx**

```tsx
// app/page.tsx
"use client";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";
import GitHubHeatmap from "@/components/sections/GitHubHeatmap";
import Footer from "@/components/shared/Footer";
import CinematicSection from "@/components/shared/CinematicSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <CinematicSection id="about-wrapper">
        <About />
      </CinematicSection>
      <CinematicSection id="github-wrapper">
        <GitHubHeatmap />
      </CinematicSection>
      <CinematicSection id="experience-wrapper">
        <Experience />
      </CinematicSection>
      <CinematicSection id="projects-wrapper">
        <Projects />
      </CinematicSection>
      <CinematicSection id="skills-wrapper">
        <Skills />
      </CinematicSection>
      <CinematicSection id="achievements-wrapper">
        <Achievements />
      </CinematicSection>
      <CinematicSection id="contact-wrapper" disableFadeOut>
        <Contact />
      </CinematicSection>
      <Footer />
    </main>
  );
}
```

- [ ] **Step 3: Verify transitions work**

```bash
npm run dev
```
Expected: Sections fade in/out as you scroll. No snap points. Seamless flow.

- [ ] **Step 4: Commit**

```bash
git add components/shared/CinematicSection.tsx app/page.tsx
git commit -m "feat: add CinematicSection wrapper for scroll-linked transitions"
```

---

## Chunk 2: Hero — GTA VI Text Mask

### Task 4: Rewrite Hero with Text Cutout Mask

**Files:**
- Modify: `components/sections/Hero.tsx` (full rewrite)

- [ ] **Step 1: Rewrite Hero.tsx**

```tsx
// components/sections/Hero.tsx
"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { meta } from "@/lib/data";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
});

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Phase 1: text mask parallax (0–50%)
  const bgPositionY = useTransform(scrollYProgress, [0, 0.5], ["30%", "70%"]);

  // Phase 1→2 transition (40–60%)
  const maskOpacity = useTransform(scrollYProgress, [0.35, 0.55], [1, 0]);
  const maskScale = useTransform(scrollYProgress, [0.35, 0.55], [1, 1.05]);

  // Phase 2: hero content reveal (50–80%)
  const contentOpacity = useTransform(scrollYProgress, [0.5, 0.75], [0, 1]);
  const contentY = useTransform(scrollYProgress, [0.5, 0.75], [40, 0]);

  // Background color transition: black → --bg
  const bgOpacity = useTransform(scrollYProgress, [0.4, 0.6], [0, 1]);

  return (
    <section ref={containerRef} id="home" className="relative h-[200vh]">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        {/* Black background */}
        <div className="absolute inset-0 bg-black" />

        {/* Warm bg fade-in */}
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundColor: "rgb(var(--bg))",
            opacity: bgOpacity,
          }}
        />

        {/* Phase 1: Text mask with image */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={{ opacity: maskOpacity, scale: maskScale }}
        >
          <motion.h1
            className="font-display font-black text-center leading-[0.85] tracking-tighter select-none"
            style={{
              fontSize: "clamp(3rem, 25vw, 20rem)",
              backgroundImage: "url('/images/my-photo.JPG')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundPositionY: bgPositionY,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              WebkitTextFillColor: "transparent",
            }}
          >
            KSHITIZ
          </motion.h1>
        </motion.div>

        {/* Phase 2: Normal hero content */}
        <motion.div
          className="relative z-10 section-container"
          style={{ opacity: contentOpacity, y: contentY }}
        >
          <div className="mb-8">
            <h1 className="font-display text-[clamp(3rem,10vw,8rem)] font-bold leading-[0.9] tracking-tight text-text-primary">
              {meta.firstName.toUpperCase()}
            </h1>
            <h1 className="font-display text-[clamp(3rem,10vw,8rem)] font-bold leading-[0.9] tracking-tight gradient-text">
              {meta.lastName.toUpperCase()}
            </h1>
          </div>

          <p className="font-body text-lg md:text-xl text-text-muted max-w-xl leading-relaxed">
            {meta.tagline}
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            <a
              href="#projects"
              data-hover
              className="font-display text-sm px-6 py-3 rounded-full bg-accent-primary text-bg font-medium btn-glow transition-all hover:scale-[1.02]"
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
              target="_blank"
              rel="noopener noreferrer"
              data-hover
              className="font-display text-sm px-6 py-3 text-text-muted hover:text-accent-tertiary transition-colors"
            >
              Resume &darr;
            </a>
          </div>
        </motion.div>

        {/* Scroll indicator — only visible in phase 1 */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted"
          style={{ opacity: maskOpacity }}
        >
          <span className="font-mono text-[10px] uppercase tracking-widest">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown size={16} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify in browser**

```bash
npm run dev
```
Expected: Black screen with "KSHITIZ" showing the photo through letters. Scrolling parallaxes the image, then fades to normal hero content.

- [ ] **Step 3: Commit**

```bash
git add components/sections/Hero.tsx
git commit -m "feat: GTA VI text-mask hero with scroll-driven parallax"
```

---

## Chunk 3: Section Backgrounds — Images

### Task 5: About Section — Full-Bleed Image Background

**Files:**
- Modify: `components/sections/About.tsx`

- [ ] **Step 1: Add image background to About**

Add the background image div right after the opening `<section>` tag. Make the section `relative overflow-hidden` and content `relative z-10`.

At the top of the section (inside `<section>`, before `<div className="section-container">`), add:

```tsx
{/* Full-bleed background */}
<div className="absolute inset-0 z-0">
  <img
    src="/images/my-photo.JPG"
    alt=""
    aria-hidden
    className="w-full h-full object-cover"
    style={{
      filter: "brightness(0.06) blur(8px)",
      transform: "scale(1.1)",
    }}
  />
</div>
```

Update the `<section>` tag to:
```tsx
<section id="about" className="relative overflow-hidden py-24 md:py-32">
```

Update the `<div className="section-container">` to:
```tsx
<div className="section-container relative z-10">
```

- [ ] **Step 2: Verify in browser**

Expected: About section has a very dark, blurred version of the photo behind text. Text is fully readable. No overlap issues.

- [ ] **Step 3: Commit**

```bash
git add components/sections/About.tsx
git commit -m "feat: add full-bleed image background to About section"
```

---

### Task 6: GitHub Heatmap — Image Shadow Background

**Files:**
- Modify: `components/sections/GitHubHeatmap.tsx`

- [ ] **Step 1: Add image background**

Wrap the existing content in a `relative overflow-hidden` container and add the background image:

```tsx
// components/sections/GitHubHeatmap.tsx
"use client";

import { motion } from "framer-motion";
import { GitHubCalendar } from "react-github-calendar";
import { meta } from "@/lib/data";

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const warmTheme = {
  dark: ["#252018", "#3a2e1e", "#7a5a3a", "#d4a574", "#e2725b"],
};

export default function GitHubHeatmap() {
  return (
    <div className="relative overflow-hidden">
      {/* Ghost background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/github-contri.png"
          alt=""
          aria-hidden
          className="w-full h-full object-cover"
          style={{
            filter: "brightness(0.08) blur(4px)",
            transform: "scale(1.1)",
          }}
        />
      </div>

      <motion.div
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="relative z-10 py-16"
      >
        <div className="section-container">
          <div className="glass-card-warm p-6 md:p-8 overflow-x-auto">
            <p className="font-mono text-xs text-accent-primary uppercase tracking-widest mb-4">
              GitHub Activity
            </p>
            <GitHubCalendar
              username={meta.githubUsername}
              theme={warmTheme}
              colorScheme="dark"
              fontSize={12}
              blockSize={12}
              blockMargin={4}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
```

- [ ] **Step 2: Verify in browser**

Expected: Ghost shadow of the contribution graph visible behind the live heatmap.

- [ ] **Step 3: Commit**

```bash
git add components/sections/GitHubHeatmap.tsx
git commit -m "feat: add ghost image background to GitHub heatmap section"
```

---

### Task 7: Projects — GTA VI Parallax Cards

**Files:**
- Modify: `components/sections/Projects.tsx` (full rewrite)
- Modify: `lib/data.ts` (add image fields to Project interface)

- [ ] **Step 1: Add image fields to Project interface and data**

In `lib/data.ts`, update the `Project` interface and data:

Add to the interface:
```ts
export interface Project {
  id: number;
  name: string;
  subtitle: string;
  tech: string[];
  description: string;
  highlights: string[];
  github: string;
  live?: string;
  year: string;
  featured?: boolean;
  bgImage?: string;
  fgImage?: string;
}
```

Add image fields to the project entries:

```ts
// Hermes (id: 1)
bgImage: "/images/hermes.png",

// NodeBase (id: 2)
bgImage: "/images/workflow-nodebase-1.png",
fgImage: "/images/worklfow-nodebase-2.png",

// MyTube (id: 3)
bgImage: "/images/my-tube-3.png",
fgImage: "/images/my-tube-2.png",
```

- [ ] **Step 2: Rewrite Projects.tsx with parallax cards**

```tsx
// components/sections/Projects.tsx
"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { projects, type Project } from "@/lib/data";

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

function ParallaxProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const fgY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <motion.div
      ref={cardRef}
      variants={reveal}
      className="relative overflow-hidden rounded-2xl h-[50vh] md:h-[70vh] min-h-[400px] md:min-h-[500px] group"
    >
      {/* Background image layer */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: bgY }}
      >
        <img
          src={project.bgImage}
          alt=""
          aria-hidden
          className="w-full h-[120%] object-cover"
          style={{ filter: "brightness(0.3)" }}
        />
      </motion.div>

      {/* Foreground image layer (if exists) */}
      {project.fgImage && (
        <motion.div
          className="absolute inset-0 z-10 flex items-center justify-center"
          style={{ y: fgY }}
        >
          <img
            src={project.fgImage}
            alt={`${project.name} screenshot`}
            className="w-[85%] max-w-2xl rounded-lg shadow-2xl border border-white/10"
          />
        </motion.div>
      )}

      {/* Single image — show centered without foreground */}
      {!project.fgImage && (
        <motion.div
          className="absolute inset-0 z-10 flex items-center justify-center"
          style={{ y: fgY }}
        >
          <img
            src={project.bgImage}
            alt={`${project.name} screenshot`}
            className="w-[80%] max-w-2xl rounded-lg shadow-2xl border border-white/10 opacity-40"
          />
        </motion.div>
      )}

      {/* Text overlay */}
      <div className="absolute inset-0 z-20 flex flex-col justify-end p-8 md:p-12 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-accent-tertiary uppercase tracking-widest mb-2">
            {project.year}
          </p>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-white mb-2">
            {project.name}
          </h3>
          <p className="font-mono text-sm text-white/60 mb-4">
            {project.subtitle}
          </p>
          <p className="font-body text-sm md:text-base text-white/75 leading-relaxed mb-6 max-w-lg">
            {project.description}
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.map((t) => (
              <span
                key={t}
                className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-white/10 text-white/70 border border-white/10"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              data-hover
              className="flex items-center gap-2 font-mono text-xs px-4 py-2 rounded-full bg-white/10 text-white/80 border border-white/10 hover:bg-white/20 transition-all"
            >
              <Github size={14} /> GitHub
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                data-hover
                className="flex items-center gap-2 font-mono text-xs px-4 py-2 rounded-full bg-accent-primary/20 text-accent-primary border border-accent-primary/20 hover:bg-accent-primary/30 transition-all"
              >
                <ExternalLink size={14} /> Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="section-container">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Header */}
          <motion.div variants={reveal} className="mb-12">
            <p className="font-mono text-xs text-accent-primary uppercase tracking-widest mb-3">
              Projects
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary">
              Things I&apos;ve Built
            </h2>
          </motion.div>

          {/* Parallax project cards */}
          <div className="space-y-16">
            {projects.map((p) => (
              <ParallaxProjectCard key={p.id} project={p} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Verify in browser**

Expected: Each project is a tall card with parallax image movement on scroll. MyTube and NodeBase show bg + fg layers. Hermes shows single image parallax. Text overlays at bottom with gradient fade.

- [ ] **Step 4: Commit**

```bash
git add lib/data.ts components/sections/Projects.tsx
git commit -m "feat: GTA VI parallax project cards with image backgrounds"
```

---

## Chunk 4: Section Backgrounds — Aceternity & Custom Effects

### Task 8: Create BackgroundBeams Component

**Files:**
- Create: `components/ui/background-beams.tsx`

- [ ] **Step 1: Create the component**

```tsx
// components/ui/background-beams.tsx
"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BackgroundBeamsProps {
  className?: string;
}

export function BackgroundBeams({ className }: BackgroundBeamsProps) {
  const paths = [
    "M-380 -189C-380 -189 -312 216 152 343C616 470 684 875 684 875",
    "M-373 -197C-373 -197 -305 208 159 335C623 462 691 867 691 867",
    "M-366 -205C-366 -205 -298 200 166 327C630 454 698 859 698 859",
    "M-359 -213C-359 -213 -291 192 173 319C637 446 705 851 705 851",
    "M-352 -221C-352 -221 -284 184 180 311C644 438 712 843 712 843",
    "M-345 -229C-345 -229 -277 176 187 303C651 430 719 835 719 835",
    "M-338 -237C-338 -237 -270 168 194 295C658 422 726 827 726 827",
    "M-331 -245C-331 -245 -263 160 201 287C665 414 733 819 733 819",
    "M-324 -253C-324 -253 -256 152 208 279C672 406 740 811 740 811",
    "M-317 -261C-317 -261 -249 144 215 271C679 398 747 803 747 803",
    "M-310 -269C-310 -269 -242 136 222 263C686 390 754 795 754 795",
    "M-303 -277C-303 -277 -235 128 229 255C693 382 761 787 761 787",
    "M-296 -285C-296 -285 -228 120 236 247C700 374 768 779 768 779",
    "M-289 -293C-289 -293 -221 112 243 239C707 366 775 771 775 771",
    "M-282 -301C-282 -301 -214 104 250 231C714 358 782 763 782 763",
    "M-275 -309C-275 -309 -207 96 257 223C721 350 789 755 789 755",
    "M-268 -317C-268 -317 -200 88 264 215C728 342 796 747 796 747",
    "M-261 -325C-261 -325 -193 80 271 207C735 334 803 739 803 739",
    "M-254 -333C-254 -333 -186 72 278 199C742 326 810 731 810 731",
    "M-247 -341C-247 -341 -179 64 285 191C749 318 817 723 817 723",
  ];

  return (
    <div
      className={cn(
        "absolute inset-0 z-0 overflow-hidden",
        className
      )}
    >
      <svg
        className="absolute w-full h-full pointer-events-none"
        viewBox="0 0 696 316"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {paths.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            stroke={`url(#beam-gradient-${i})`}
            strokeWidth="0.5"
            strokeOpacity="0.15"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: 1,
              opacity: [0, 0.4, 0],
            }}
            transition={{
              pathLength: {
                duration: 4 + Math.random() * 4,
                ease: "easeInOut",
                repeat: Infinity,
                repeatDelay: Math.random() * 3,
                delay: Math.random() * 3,
              },
              opacity: {
                duration: 4 + Math.random() * 4,
                ease: "easeInOut",
                repeat: Infinity,
                repeatDelay: Math.random() * 3,
                delay: Math.random() * 3,
              },
            }}
          />
        ))}
        <defs>
          {paths.map((_, i) => (
            <linearGradient
              key={i}
              id={`beam-gradient-${i}`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop
                offset="0%"
                stopColor="rgb(var(--accent-primary))"
                stopOpacity="0"
              />
              <stop
                offset="50%"
                stopColor="rgb(var(--accent-primary))"
                stopOpacity="0.6"
              />
              <stop
                offset="100%"
                stopColor="rgb(var(--accent-tertiary))"
                stopOpacity="0"
              />
            </linearGradient>
          ))}
        </defs>
      </svg>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
mkdir -p components/ui
git add components/ui/background-beams.tsx
git commit -m "feat: add BackgroundBeams component"
```

---

### Task 9: Create Custom Sparkles Component

**Files:**
- Create: `components/ui/sparkles.tsx`

- [ ] **Step 1: Create canvas-based sparkles**

```tsx
// components/ui/sparkles.tsx
"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const DEFAULT_COLORS = [
  "rgba(226,114,91,0.6)",
  "rgba(212,165,116,0.6)",
  "rgba(126,184,162,0.4)",
];

interface SparklesProps {
  className?: string;
  particleCount?: number;
  colors?: string[];
  speed?: number;
  minSize?: number;
  maxSize?: number;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  opacityDirection: number;
  color: string;
}

export function Sparkles({
  className,
  particleCount = 30,
  colors = DEFAULT_COLORS,
  speed = 0.3,
  minSize = 1,
  maxSize = 3,
}: SparklesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resize();

    // Initialize particles
    const rect = canvas.getBoundingClientRect();
    particlesRef.current = Array.from({ length: particleCount }, () => ({
      x: Math.random() * rect.width,
      y: Math.random() * rect.height,
      size: minSize + Math.random() * (maxSize - minSize),
      speedX: (Math.random() - 0.5) * speed,
      speedY: (Math.random() - 0.5) * speed,
      opacity: Math.random(),
      opacityDirection: Math.random() > 0.5 ? 0.005 : -0.005,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    const animate = () => {
      const r = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, r.width, r.height);

      for (const p of particlesRef.current) {
        // Update position
        p.x += p.speedX;
        p.y += p.speedY;

        // Wrap around
        if (p.x < 0) p.x = r.width;
        if (p.x > r.width) p.x = 0;
        if (p.y < 0) p.y = r.height;
        if (p.y > r.height) p.y = 0;

        // Pulse opacity
        p.opacity += p.opacityDirection;
        if (p.opacity >= 1 || p.opacity <= 0.1) {
          p.opacityDirection *= -1;
        }

        // Draw
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color.replace(/[\d.]+\)$/, `${p.opacity})`);
        ctx.fill();
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [particleCount, colors, speed, minSize, maxSize]);

  return (
    <canvas
      ref={canvasRef}
      className={cn("absolute inset-0 z-0 pointer-events-none", className)}
      style={{ width: "100%", height: "100%" }}
    />
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/ui/sparkles.tsx
git commit -m "feat: add custom canvas-based Sparkles component"
```

---

### Task 10: Add BackgroundBeams to Experience Section

**Files:**
- Modify: `components/sections/Experience.tsx`

- [ ] **Step 1: Add BackgroundBeams**

Add import at top:
```tsx
import { BackgroundBeams } from "@/components/ui/background-beams";
```

Update the `<section>` tag to:
```tsx
<section id="experience" className="relative overflow-hidden py-24 md:py-32">
```

Add `<BackgroundBeams />` right after the opening `<section>` tag (before `<div className="section-container">`).

Add `relative z-10` to the `<div className="section-container">`:
```tsx
<div className="section-container relative z-10">
```

- [ ] **Step 2: Verify in browser**

Expected: Subtle animated beam lines behind the experience timeline cards.

- [ ] **Step 3: Commit**

```bash
git add components/sections/Experience.tsx
git commit -m "feat: add BackgroundBeams to Experience section"
```

---

### Task 11: Add Sparkles to Skills Section

**Files:**
- Modify: `components/sections/Skills.tsx`

- [ ] **Step 1: Add Sparkles**

Add import:
```tsx
import { Sparkles } from "@/components/ui/sparkles";
```

Update `<section>` tag:
```tsx
<section id="skills" className="relative overflow-hidden py-24 md:py-32">
```

Add `<Sparkles />` right after opening `<section>` tag.

Add `relative z-10` to `<div className="section-container">`:
```tsx
<div className="section-container relative z-10">
```

- [ ] **Step 2: Verify in browser**

Expected: Subtle warm particles floating behind the skills grid.

- [ ] **Step 3: Commit**

```bash
git add components/sections/Skills.tsx
git commit -m "feat: add Sparkles to Skills section"
```

---

### Task 12: Add BackgroundBeams to Contact Section

**Files:**
- Modify: `components/sections/Contact.tsx`

- [ ] **Step 1: Add BackgroundBeams**

Add import:
```tsx
import { BackgroundBeams } from "@/components/ui/background-beams";
```

The section already has `relative overflow-hidden`. Add `<BackgroundBeams />` right after the opening `<section>` tag.

The `section-container` div already has `relative z-10`. No change needed there.

- [ ] **Step 2: Verify in browser**

Expected: Beam effects behind the contact form.

- [ ] **Step 3: Commit**

```bash
git add components/sections/Contact.tsx
git commit -m "feat: add BackgroundBeams to Contact section"
```

---

## Chunk 5: Final Verification & Cleanup

### Task 13: Build Verification & Cleanup

**Files:**
- Verify all modified files

- [ ] **Step 1: Run production build**

```bash
cd C:/Users/hp/OneDrive/Desktop/portfolio-kshzz24/nextjs-portfolio
npm run build
```
Expected: Build succeeds with no errors.

- [ ] **Step 2: Run lint**

```bash
npm run lint
```
Expected: No lint errors.

- [ ] **Step 3: Manual smoke test**

```bash
npm run dev
```

Verify each section in browser:
1. Hero: KSHITIZ text mask → parallax → fade to hero content
2. About: Blurred photo background, text readable, no overlap
3. GitHub Heatmap: Ghost image background behind live heatmap
4. Experience: BackgroundBeams animating
5. Projects: Parallax image cards for all 3 projects
6. Skills: Sparkles floating behind skill tabs
7. Achievements: Clean, no background effect
8. Contact: BackgroundBeams behind form
9. Scroll: Seamless transitions, no scrollbar, no breakpoints
10. No 3D elements anywhere

- [ ] **Step 4: Final commit if any fixes needed**

```bash
git add -A
git commit -m "fix: final adjustments for cinematic scroll redesign"
```
