"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { links, meta } from "@/lib/data";

const socialLinks = [
  { icon: Github, href: links.github, label: "GitHub" },
  { icon: Linkedin, href: links.linkedin, label: "LinkedIn" },
  { icon: Mail, href: links.email, label: "Email" },
];

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="section-container py-12">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          {/* Left — Brand */}
          <div className="space-y-3">
            <p className="font-display text-lg font-bold text-text-primary">
              {meta.firstName} {meta.lastName}
            </p>
            <p className="font-body text-sm text-text-muted max-w-xs">
              {meta.tagline}
            </p>
          </div>

          {/* Center — Nav links */}
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                data-hover
                className="font-mono text-xs text-text-muted hover:text-accent-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right — Socials */}
          <div className="flex items-center gap-3">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                data-hover
                className="p-2.5 rounded-full text-text-muted hover:text-accent-primary hover:bg-accent-primary/10 transition-all"
              >
                <s.icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="section-divider mt-8 mb-6" />
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="font-mono text-[10px] text-text-muted">
            &copy; {new Date().getFullYear()} {meta.name}. All rights reserved.
          </p>
          <p className="font-mono text-[10px] text-text-muted">
            {meta.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
