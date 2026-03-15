"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleTerminalToggle = () => {
    window.dispatchEvent(new CustomEvent("toggle-terminal"));
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed top-4 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 rounded-full transition-all duration-300",
          scrolled
            ? "bg-surface/80 backdrop-blur-md border border-border shadow-warm"
            : "bg-transparent"
        )}
      >
        <div className="flex items-center gap-8">
          <a
            href="#home"
            className="font-display text-lg font-bold text-text-primary hover:text-accent-primary transition-colors"
            data-hover
          >
            KB.
          </a>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  data-hover
                  className={cn(
                    "relative font-mono text-xs uppercase tracking-wider transition-colors",
                    isActive
                      ? "text-accent-primary"
                      : "text-text-muted hover:text-text-primary"
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent-primary rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Terminal toggle */}
          <button
            onClick={handleTerminalToggle}
            data-hover
            className="p-2 rounded-full text-text-muted hover:text-accent-primary hover:shadow-glow transition-all"
            aria-label="Toggle terminal"
          >
            <Terminal size={16} />
          </button>

          <a
            href="#contact"
            data-hover
            className="hidden md:block font-display text-sm px-4 py-1.5 rounded-full bg-accent-primary text-bg font-medium hover:shadow-glow transition-shadow"
          >
            Get in Touch
          </a>

          <button
            className="md:hidden text-text-primary"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            data-hover
          >
            <Menu size={20} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-bg/95 backdrop-blur-lg flex flex-col items-center justify-center gap-8"
          >
            <button
              className="absolute top-6 right-6 text-text-primary"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              data-hover
            >
              <X size={24} />
            </button>

            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="font-display text-3xl text-text-primary hover:text-accent-primary transition-colors"
                data-hover
              >
                {link.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
