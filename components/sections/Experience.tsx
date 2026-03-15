"use client";

import { motion } from "framer-motion";
import { experience } from "@/lib/data";
import { BackgroundBeams } from "@/components/ui/background-beams";

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

export default function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden py-24 md:py-32">
      <BackgroundBeams />
      <div className="section-container relative z-10">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Header */}
          <motion.div variants={reveal} className="mb-12">
            <p className="font-mono text-xs text-accent-primary uppercase tracking-widest mb-3">
              Experience
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary">
              Where I&apos;ve Worked
            </h2>
          </motion.div>

          {/* Timeline */}
          <div className="space-y-8">
            {experience.map((job) => (
              <motion.div
                key={job.id}
                variants={reveal}
                className="group glass-card-warm p-6 md:p-8 hover:border-accent-primary/30 transition-all duration-300 relative overflow-hidden"
              >
                {/* Left accent */}
                <div className="absolute left-0 top-0 bottom-0 w-1 rounded-r-full bg-border group-hover:bg-accent-primary transition-colors duration-300" />

                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-text-primary group-hover:text-accent-primary transition-colors">
                      {job.company}
                    </h3>
                    <p className="font-body text-sm text-text-muted">
                      {job.role}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs px-3 py-1 rounded-full bg-accent-primary/10 text-accent-primary border border-accent-primary/20">
                      {job.period}
                    </span>
                    <span className="font-mono text-xs text-text-muted">
                      {job.type}
                    </span>
                  </div>
                </div>

                <ul className="space-y-3">
                  {job.highlights.map((h, i) => (
                    <li key={i} className="flex gap-3 text-sm font-body text-text-primary/75 leading-relaxed">
                      <span className="text-accent-secondary mt-1.5 shrink-0">&bull;</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
