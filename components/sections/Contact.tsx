"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { links, meta } from "@/lib/data";
import { BackgroundBeams } from "@/components/ui/background-beams";

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const socialLinks = [
  { icon: Github, href: links.github, label: "GitHub" },
  { icon: Linkedin, href: links.linkedin, label: "LinkedIn" },
  { icon: Mail, href: links.email, label: "Email" },
];

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    // Construct mailto link as fallback (no backend needed for now)
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name") as string;
    const email = data.get("email") as string;
    const message = data.get("message") as string;

    const mailtoLink = `mailto:${meta.email}?subject=Portfolio Contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
    window.open(mailtoLink, "_blank");
    setStatus("sent");
    form.reset();

    setTimeout(() => setStatus("idle"), 3000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      <BackgroundBeams />
      <div className="section-container relative z-10">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Header */}
          <motion.div variants={reveal} className="text-center mb-12">
            <p className="font-mono text-xs text-accent-primary uppercase tracking-widest mb-3">
              Contact
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-text-primary">
              Let&apos;s build something
              <br />
              <span className="gradient-text">remarkable</span>
            </h2>
            <p className="font-body text-text-muted mt-4 max-w-md mx-auto">
              Got a project in mind? Drop a message and let&apos;s talk.
            </p>
          </motion.div>

          {/* Form */}
          <motion.form
            variants={reveal}
            onSubmit={handleSubmit}
            className="max-w-lg mx-auto space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                required
                placeholder="Name"
                className="w-full bg-surface border border-border rounded-container px-4 py-3 font-body text-sm text-text-primary placeholder:text-text-muted/50 focus:outline-none focus:border-accent-primary/50 focus-glow transition-all"
              />
              <input
                type="email"
                name="email"
                required
                placeholder="Email"
                className="w-full bg-surface border border-border rounded-container px-4 py-3 font-body text-sm text-text-primary placeholder:text-text-muted/50 focus:outline-none focus:border-accent-primary/50 focus-glow transition-all"
              />
            </div>
            <textarea
              name="message"
              required
              rows={5}
              placeholder="What's on your mind?"
              className="w-full bg-surface border border-border rounded-container px-4 py-3 font-body text-sm text-text-primary placeholder:text-text-muted/50 focus:outline-none focus:border-accent-primary/50 focus-glow transition-all resize-none"
            />
            <button
              type="submit"
              disabled={status === "sending"}
              data-hover
              className="w-full font-display text-sm px-6 py-3 rounded-full bg-accent-primary text-bg font-medium btn-glow transition-all hover:scale-[1.01] disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {status === "sent" ? (
                "Message Sent!"
              ) : status === "sending" ? (
                "Sending..."
              ) : (
                <>
                  Send Message <Send size={14} />
                </>
              )}
            </button>
          </motion.form>

          {/* Social links */}
          <motion.div
            variants={reveal}
            className="flex items-center justify-center gap-4 mt-10"
          >
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                data-hover
                className="p-3.5 rounded-full glass-card-warm text-text-muted hover:text-accent-primary hover:border-accent-primary/30 transition-all"
              >
                <s.icon size={22} />
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
