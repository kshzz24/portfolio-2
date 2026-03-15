# Cinematic Scroll Portfolio Redesign

## Overview
Transform the portfolio from a standard scrolling site with a global 3D background into a GTA VI-inspired cinematic scroll experience with seamless, video-like transitions between sections, section-specific image backgrounds, and selective Aceternity UI effects.

## Goals
1. Fix the About section text overlapping with the 3D background
2. Replace the global 3D Scene with section-specific backgrounds
3. Create seamless, fluid scroll transitions (no snap, no visible breakpoints)
4. Hide the scrollbar entirely
5. Use real images from `public/images/` as section backgrounds
6. Add Aceternity UI components only for Experience, Skills, and Contact

## Non-Goals
- No scroll snapping (sections should flow like a continuous video)
- No 3D/R3F elements (removing entirely)

## Important Notes
- **Color context:** Hero mask uses true `#000000` black (not `--bg` warm brown) for the cinematic text cutout effect. Phase 2 transitions from `#000` → `rgb(var(--bg))`.
- **`scroll-behavior: smooth` must be removed** from `globals.css` — it conflicts with framer-motion's `useScroll`/`useTransform` scroll-linked animations.
- **`-webkit-background-clip: text`** must be used alongside `background-clip: text` for Safari support.
- **Filename note:** `worklfow-nodebase-2.png` is the actual filename on disk (typo is intentional match).
- **SparklesCore:** Use a custom canvas-based particle implementation instead of Aceternity's SparklesCore (which requires `@tsparticles`). Write a lightweight `<Sparkles>` component using HTML Canvas + requestAnimationFrame. ~30 particles, warm colors, no deps.
- **R3F cleanup:** Remove `@react-three/fiber`, `@react-three/drei`, `three` from `package.json` since 3D is being fully removed.
- **Noise overlay:** Stays at z-9999, sits on top of everything including new backgrounds. No changes needed.
- **Mobile:** Hero text mask uses `clamp(3rem, 25vw, 20rem)` for responsive sizing. Project parallax cards collapse to stacked layout on mobile. Respect `prefers-reduced-motion` — disable parallax/scale transforms, keep simple fade transitions.

---

## Architecture

### Global Infrastructure

#### 1. Remove 3D Scene
- Delete `components/three/Scene.tsx`
- Remove `Scene` import and render from `app/page.tsx`
- Can remove `components/three/` directory if empty

#### 2. Hide Scrollbar (globals.css)
```css
html {
  scrollbar-width: none; /* Firefox */
}
html::-webkit-scrollbar {
  display: none; /* Chrome, Safari, Edge */
}
```
Remove existing scrollbar styles (`::-webkit-scrollbar`, `::-webkit-scrollbar-track`, `::-webkit-scrollbar-thumb`).

#### 3. CinematicSection Wrapper Component
**File:** `components/shared/CinematicSection.tsx`

A reusable wrapper that applies scroll-linked animations to any section:
- Uses `framer-motion` `useScroll` with `target` ref and `offset: ["start end", "end start"]`
- `useTransform` maps scroll progress to:
  - Opacity: `[0, 0.15, 0.85, 1]` → `[0, 1, 1, 0]` (fade in/out at edges)
  - Y offset: `[0, 0.15, 0.85, 1]` → `[60, 0, 0, -60]` (parallax slide)
  - Scale: `[0, 0.15, 0.85, 1]` → `[0.97, 1, 1, 0.97]` (breathing)
- Props: `children`, `className`, `id`, `disableFadeOut` (for Contact/Footer)
- Each section wrapped in this component in `page.tsx`

---

### Section Designs

#### Hero — GTA VI Text Mask
**File:** `components/sections/Hero.tsx` (rewrite)

**Phase 1 (0–50% scroll of 200vh container):**
- Full black screen (`bg-black`)
- "KSHITIZ" in massive text (~25vw, font-weight 900, Space Grotesk)
- `background: url('/images/my-photo.JPG') center/cover`
- `background-clip: text`, `color: transparent`
- `backgroundPositionY` animated from `30%` → `70%` via `useTransform`
- Everything outside letters is black

**Phase 2 (50–100% scroll):**
- Text fades out (opacity 1→0, scale 1→1.05)
- Normal hero content fades in (name, tagline, CTA buttons)
- Background transitions from black to `rgb(var(--bg))`

**Technical:**
- Outer container: `h-[200vh]` for scroll room
- Inner container: `sticky top-0 h-screen` pinned during scroll
- `useScroll({ target: ref })` tracks progress 0→1

#### About — Full-Bleed Image Background
**File:** `components/sections/About.tsx` (modify)

- Add `relative overflow-hidden` to section
- Background div: `absolute inset-0 z-0`
  - `<img>` or CSS background: `my-photo.JPG`
  - `filter: brightness(0.06) blur(8px)`, `transform: scale(1.1)` (prevent edge bleed)
  - `object-fit: cover`, full width/height
- Content sits at `relative z-10`
- No Aceternity
- Keep existing layout (5-col grid, bio left, education/stats right)

#### Projects — GTA VI Parallax Cards
**File:** `components/sections/Projects.tsx` (rewrite)

Two projects get image parallax treatment (MyTube, NodeBase). Hermes stays as text card.

**Parallax card structure per project:**
- Container with `overflow-hidden`, fixed height (~70vh)
- Background layer: `bgImage` at `z-0`, slight parallax via `useScroll`/`useTransform`
- Foreground layer: `fgImage` at `z-10`, moves faster than background (depth effect)
- Text overlay at `z-20`: project name, description, tech tags, links
- Glassmorphism overlay on text area for readability

**Image mapping:**
| Project | bgImage | fgImage |
|---|---|---|
| MyTube | `my-tube-3.png` | `my-tube-2.png` |
| NodeBase | `workflow-nodebase-1.png` | `worklfow-nodebase-2.png` |
| Hermes | `hermes.png` | None (single image parallax only) |

#### GitHub Heatmap — Image Shadow Background
**File:** `components/sections/GitHubHeatmap.tsx` (modify)

- Add `relative overflow-hidden` wrapper
- Background: `github-contri.png` full-bleed
  - `filter: brightness(0.08) blur(4px)`, `transform: scale(1.1)`
- Live `GitHubCalendar` component renders above at `z-10`
- Creates a "ghost" effect of contribution data as ambient background

#### Experience — Aceternity BackgroundBeams
**File:** `components/sections/Experience.tsx` (modify)

- Add `relative overflow-hidden` to section
- Add `BackgroundBeams` component (from Aceternity) at `z-0`
- Beam color: `rgb(var(--accent-primary))` with low opacity
- Content at `z-10`
- Keep existing timeline card layout

**New file:** `components/ui/background-beams.tsx` (copy from Aceternity)

#### Skills — Custom Sparkles (Canvas-based)
**File:** `components/sections/Skills.tsx` (modify)

- Add `relative overflow-hidden` to section
- Add custom `<Sparkles>` at `z-0`
- Config: ~30 particles, slow speed, warm colors (`--accent-tertiary`, `--accent-primary`)
- Content at `z-10`
- Keep existing tab-based layout

**New file:** `components/ui/sparkles.tsx` — lightweight canvas-based particle system (no tsparticles dependency). Uses `useRef` + `useEffect` + `requestAnimationFrame` + HTML Canvas 2D.

#### Achievements — Clean
No changes to background. Keep existing layout.

#### Contact — Aceternity BackgroundBeams (variant)
**File:** `components/sections/Contact.tsx` (modify)

- Add `relative overflow-hidden`
- `BackgroundBeams` at `z-0` (reuse same component, different props if possible)
- Content at `z-10`
- Keep existing form + social links layout

---

### Page Composition
**File:** `app/page.tsx`

```tsx
<main>
  {/* No more <Scene /> */}
  <Hero />
  <CinematicSection id="about"><About /></CinematicSection>
  <CinematicSection id="github"><GitHubHeatmap /></CinematicSection>
  <CinematicSection id="experience"><Experience /></CinematicSection>
  <CinematicSection id="projects"><Projects /></CinematicSection>
  <CinematicSection id="skills"><Skills /></CinematicSection>
  <CinematicSection id="achievements"><Achievements /></CinematicSection>
  <CinematicSection id="contact" disableFadeOut><Contact /></CinematicSection>
  <Footer />
</main>
```

Hero is NOT wrapped in CinematicSection — it has its own scroll-driven animation system (the 200vh mask effect).

---

## CSS Changes (globals.css)

1. Remove `scroll-behavior: smooth` from `html`
2. Remove scrollbar styles, add `scrollbar-width: none` + `::-webkit-scrollbar { display: none }`
3. Remove existing `::-webkit-scrollbar-*` rules
4. Keep all other styles (glass cards, gradient text, noise overlay, etc.)

## Files to Create
- `components/shared/CinematicSection.tsx`
- `components/ui/background-beams.tsx` (Aceternity copy)
- `components/ui/sparkles.tsx` (Aceternity copy)

## Files to Modify
- `app/page.tsx` — remove Scene, wrap sections in CinematicSection
- `app/globals.css` — scrollbar hiding
- `components/sections/Hero.tsx` — full rewrite (GTA VI mask)
- `components/sections/About.tsx` — add image background
- `components/sections/Projects.tsx` — add parallax image cards
- `components/sections/GitHubHeatmap.tsx` — add image background
- `components/sections/Experience.tsx` — add BackgroundBeams
- `components/sections/Skills.tsx` — add SparklesCore
- `components/sections/Contact.tsx` — add BackgroundBeams

## Files to Delete
- `components/three/Scene.tsx`

## Dependencies
- No new npm packages needed
- Aceternity `BackgroundBeams` is copy-paste (no package install)
- Sparkles is a custom canvas implementation (no tsparticles)
- Remove `@react-three/fiber`, `@react-three/drei`, `three`, `@types/three` from package.json
