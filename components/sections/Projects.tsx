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
      {project.bgImage && (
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
      )}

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
      {project.bgImage && !project.fgImage && (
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
          {project.featured && (
            <span className="inline-block font-mono text-[9px] px-2.5 py-1 rounded-full bg-accent-primary/20 text-accent-primary border border-accent-primary/30 uppercase tracking-wider mb-3">
              Featured
            </span>
          )}
          <p className="font-mono text-xs text-accent-tertiary uppercase tracking-widest mb-2">
            {project.year}
          </p>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-white mb-2">
            {project.name}
          </h3>
          <p className="font-mono text-sm text-white/60 mb-4">
            {project.subtitle}
          </p>
          <p className="font-body text-sm md:text-base text-white/85 leading-relaxed mb-6 max-w-lg">
            {project.description}
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.map((t) => (
              <span
                key={t}
                className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-white/15 text-white/90 border border-white/15 backdrop-blur-sm"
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
          <div className="space-y-24">
            {projects.map((p) => (
              <ParallaxProjectCard key={p.id} project={p} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
