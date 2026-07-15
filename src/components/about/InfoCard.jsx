import { motion } from "framer-motion";

export default function InfoCard({ title, detail, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="glass-panel glow-border rounded-2xl p-5 transition-transform hover:-translate-y-1"
    >
      <h4 className="font-mono text-xs uppercase tracking-wide text-accent">
        {title}
      </h4>
      <p className="mt-2 text-sm leading-relaxed text-text-secondary">
        {detail}
      </p>
    </motion.div>
  );
}
