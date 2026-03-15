"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skills } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Sparkles } from "@/components/ui/sparkles";

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState(0);
  const activeGroup = skills[activeTab];

  return (
    <section id="skills" className="relative overflow-hidden py-24 md:py-32">
      <Sparkles particleCount={50} speed={0.2} minSize={1.5} maxSize={4} />
      <div className="section-container relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {/* Header */}
          <motion.div variants={reveal} className="mb-12">
            <p className="font-mono text-xs text-accent-primary uppercase tracking-widest mb-3">
              Skills
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary">
              What I Work With
            </h2>
          </motion.div>

          <motion.div variants={reveal}>
            {/* Category tabs */}
            <div className="flex flex-wrap gap-2 mb-8">
              {skills.map((group, idx) => (
                <button
                  key={group.domain}
                  onClick={() => setActiveTab(idx)}
                  data-hover
                  className={cn(
                    "font-mono text-xs px-4 py-2 rounded-full border transition-all duration-200",
                    activeTab === idx
                      ? "bg-accent-primary/15 border-accent-primary/40 text-accent-primary shadow-[0_0_12px_rgb(var(--accent-primary)/0.15)]"
                      : "border-border text-text-muted hover:border-border-hover hover:text-text-primary"
                  )}
                >
                  {group.domain}
                </button>
              ))}
            </div>

            {/* Skills grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeGroup.domain}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3"
              >
                {activeGroup.items.map((skill) => (
                  <div
                    key={skill}
                    className="glass-card-warm px-4 py-5 text-center hover:border-accent-primary/20 hover:shadow-glow transition-all duration-200 group"
                  >
                    <p className="font-display text-sm text-text-primary group-hover:text-accent-primary transition-colors">
                      {skill}
                    </p>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
