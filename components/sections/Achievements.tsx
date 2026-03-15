"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { achievements } from "@/lib/data";

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

function AnimatedCounter({ target, duration = 1500 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const triggered = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered.current) {
          triggered.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return <span ref={ref}>{count}</span>;
}

const gradients = [
  "from-accent-primary/10 to-accent-primary/5",
  "from-accent-tertiary/10 to-accent-tertiary/5",
  "from-accent-secondary/10 to-accent-secondary/5",
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 md:py-32">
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
              Competitive Programming
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary">
              Achievements
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((a, i) => (
              <motion.a
                key={a.platform}
                href={a.url}
                target="_blank"
                rel="noopener noreferrer"
                variants={reveal}
                data-hover
                className={`group glass-card-warm p-6 bg-gradient-to-br ${gradients[i]} hover:border-accent-primary/30 hover:shadow-glow transition-all duration-300 block hover:scale-[1.02]`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-display text-lg font-bold text-text-primary">
                      {a.platform}
                    </h3>
                    <span className="font-mono text-xs px-2 py-0.5 rounded-full bg-accent-tertiary/15 text-accent-tertiary border border-accent-tertiary/20">
                      {a.badge}
                    </span>
                  </div>
                  <ExternalLink
                    size={14}
                    className="text-text-muted group-hover:text-accent-primary transition-colors"
                  />
                </div>

                <p className="font-display text-4xl font-bold gradient-text mb-1">
                  <AnimatedCounter target={a.rating} />
                </p>

                <p className="font-body text-sm text-text-muted">{a.detail}</p>

                {a.extra && (
                  <p className="font-mono text-[10px] text-accent-secondary mt-2">
                    {a.extra}
                  </p>
                )}

                <p className="font-mono text-[10px] text-text-muted mt-3">
                  @{a.handle}
                </p>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
