"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import Terminal from "@/components/terminal/Terminal";
import { useTerminal } from "@/components/terminal/useTerminal";

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function TerminalSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });
  const [demoComplete, setDemoComplete] = useState(false);
  const [demoStarted, setDemoStarted] = useState(false);

  const handleNavigate = useCallback((section: string) => {
    const el = document.getElementById(section);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  const terminal = useTerminal({ onNavigate: handleNavigate });

  // Auto-demo: type neofetch when section comes into view
  useEffect(() => {
    if (!isInView || demoStarted) return;
    setDemoStarted(true);

    const command = "neofetch";
    let charIndex = 0;

    const typeInterval = setInterval(() => {
      if (charIndex < command.length) {
        terminal.setCurrentInput(command.slice(0, charIndex + 1));
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => {
          terminal.executeCommand(command);
          terminal.setCurrentInput("");
          setDemoComplete(true);
        }, 200);
      }
    }, 60);

    return () => clearInterval(typeInterval);
  }, [isInView, demoStarted, terminal]);

  return (
    <section id="terminal" className="py-24 md:py-32" ref={sectionRef}>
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
              Terminal
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary">
              Interactive Shell
            </h2>
          </motion.div>

          {/* Terminal */}
          <motion.div variants={reveal}>
            <Terminal
              outputLines={terminal.outputLines}
              currentInput={terminal.currentInput}
              isPasswordMode={terminal.isPasswordMode}
              passwordBuffer={terminal.passwordBuffer}
              onKeyDown={terminal.handleKeyDown}
              onSubmit={terminal.handleSubmit}
              onInputChange={terminal.handleInputChange}
              maxHeight="45vh"
            />

            {/* Hint */}
            {demoComplete && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="font-mono text-xs text-text-muted mt-4 text-center"
              >
                Type &apos;help&apos; for available commands...
              </motion.p>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
