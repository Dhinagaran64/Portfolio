import { motion } from "framer-motion";
import { aboutHighlights } from "../../data/profile";

export default function HighlightTimeline() {
  return (
    <div className="relative pl-6">
      <div className="absolute top-1 bottom-1 left-[5px] w-px bg-gradient-to-b from-accent via-border-strong to-transparent" />
      <div className="flex flex-col gap-8">
        {aboutHighlights.map((h, i) => (
          <motion.div
            key={h.year}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative"
          >
            <span className="absolute -left-6 top-1.5 h-2.5 w-2.5 rounded-full border-2 border-canvas bg-accent" />
            <span className="font-mono text-xs uppercase tracking-wide text-warm">
              {h.year}
            </span>
            <h4 className="mt-1 font-display text-base font-medium text-text-primary">
              {h.title}
            </h4>
            <p className="mt-1 max-w-md text-sm leading-relaxed text-text-secondary">
              {h.detail}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
