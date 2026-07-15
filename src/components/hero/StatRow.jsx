import { useState } from "react";
import { motion } from "framer-motion";
import { useCountUp } from "../../hooks/useCountUp";
import { profile } from "../../data/profile";

function Stat({ stat, delay }) {
  const [started, setStarted] = useState(false);
  const value = useCountUp(stat.value, { start: started });

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onViewportEnter={() => setStarted(true)}
      transition={{ duration: 0.5, delay }}
      className="flex flex-col gap-1 border-l border-border pl-4"
    >
      <span className="font-display text-2xl font-semibold text-text-primary sm:text-3xl">
        {value}
        <span className="text-accent">{stat.suffix}</span>
      </span>
      <span className="font-mono text-[11px] uppercase tracking-wide text-text-muted">
        {stat.label}
      </span>
    </motion.div>
  );
}

export default function StatRow() {
  return (
    <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
      {profile.stats.map((stat, i) => (
        <Stat key={stat.label} stat={stat} delay={0.15 * i} />
      ))}
    </div>
  );
}
