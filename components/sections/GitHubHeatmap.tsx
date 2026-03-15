"use client";

import { motion } from "framer-motion";
import { GitHubCalendar } from "react-github-calendar";
import { meta } from "@/lib/data";

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const warmTheme = {
  dark: ["#252018", "#3a2e1e", "#7a5a3a", "#d4a574", "#e2725b"],
};

export default function GitHubHeatmap() {
  return (
    <div className="relative overflow-hidden">
      {/* Ghost background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/github-contri.png"
          alt=""
          aria-hidden
          className="w-full h-full object-cover"
          style={{
            filter: "brightness(0.08) blur(4px)",
            transform: "scale(1.1)",
          }}
        />
      </div>

      <motion.div
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="relative z-10 py-16"
      >
        <div className="section-container">
          <div className="glass-card-warm p-6 md:p-8 overflow-x-auto">
            <p className="font-mono text-xs text-accent-primary uppercase tracking-widest mb-4">
              GitHub Activity
            </p>
            <GitHubCalendar
              username={meta.githubUsername}
              theme={warmTheme}
              colorScheme="dark"
              fontSize={12}
              blockSize={12}
              blockMargin={4}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
