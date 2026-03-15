"use client";

import { motion } from "framer-motion";
import { aboutBio, aboutQuote, education, stats } from "@/lib/data";

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32">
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
              About
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary">
              The Story
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-5 gap-12">
            {/* Bio — left */}
            <div className="md:col-span-3 space-y-6">
              {aboutBio.map((paragraph, i) => (
                <motion.p
                  key={i}
                  variants={reveal}
                  className="font-body text-base md:text-lg text-text-primary/80 leading-relaxed"
                >
                  {paragraph}
                </motion.p>
              ))}
              <motion.blockquote
                variants={reveal}
                className="border-l-2 border-accent-primary pl-5 font-body italic text-text-muted text-base"
              >
                &ldquo;{aboutQuote}&rdquo;
              </motion.blockquote>
            </div>

            {/* Right side */}
            <div className="md:col-span-2 space-y-8">
              {/* Education */}
              <motion.div
                variants={reveal}
                className="glass-card-warm p-6"
              >
                <p className="font-mono text-[10px] text-accent-tertiary uppercase tracking-widest mb-2">
                  Education
                </p>
                <p className="font-display text-sm font-semibold text-text-primary">
                  {education.degree}
                </p>
                <p className="font-body text-sm text-text-muted mt-1">
                  {education.institution}
                </p>
                <p className="font-mono text-xs text-text-muted mt-1">
                  {education.period} &middot; {education.location}
                </p>
              </motion.div>

              {/* Stats */}
              <motion.div
                variants={reveal}
                className="grid grid-cols-2 gap-4"
              >
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="glass-card-warm p-4 text-center"
                  >
                    <p className="font-display text-2xl font-bold gradient-text">
                      {s.value}
                    </p>
                    <p className="font-mono text-[10px] text-text-muted uppercase tracking-wider mt-1">
                      {s.label}
                    </p>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
