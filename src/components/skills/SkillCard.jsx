import { motion } from "framer-motion";

export default function SkillCard({ icon: Icon, name, desc, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: (index % 6) * 0.05 }}
      className="glass-panel glow-border group relative flex flex-col gap-3 rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1.5"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-elevated-2 text-text-primary transition-colors group-hover:bg-accent/10 group-hover:text-accent">
        <Icon size={19} />
      </div>
      <div>
        <h4 className="font-display text-sm font-semibold text-text-primary">
          {name}
        </h4>
        <p className="mt-1 text-xs leading-relaxed text-text-muted">{desc}</p>
      </div>
    </motion.div>
  );
}
