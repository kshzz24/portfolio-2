"use client";

import { useState, useCallback, useEffect } from "react";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";
import GitHubHeatmap from "@/components/sections/GitHubHeatmap";
import TerminalSection from "@/components/sections/TerminalSection";
import Footer from "@/components/shared/Footer";
import CinematicSection from "@/components/shared/CinematicSection";
import TerminalOverlay from "@/components/shared/TerminalOverlay";

export default function Home() {
  const [terminalOpen, setTerminalOpen] = useState(false);

  const closeTerminal = useCallback(() => setTerminalOpen(false), []);

  // Listen for toggle-terminal events from Navbar
  useEffect(() => {
    const handler = () => setTerminalOpen((prev) => !prev);
    window.addEventListener("toggle-terminal", handler);
    return () => window.removeEventListener("toggle-terminal", handler);
  }, []);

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
      <CinematicSection id="terminal-wrapper">
        <TerminalSection />
      </CinematicSection>
      <CinematicSection id="contact-wrapper" disableFadeOut>
        <Contact />
      </CinematicSection>
      <Footer />

      <TerminalOverlay isOpen={terminalOpen} onClose={closeTerminal} />
    </main>
  );
}
