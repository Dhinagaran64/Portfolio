import { motion } from "framer-motion";
import SkillCard from "./SkillCard";

export default function SkillGroup({ group }) {
  return (
    <div className="mb-14 last:mb-0">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.4 }}
        className="mb-5 flex items-baseline gap-3"
      >
        <span className="font-mono text-xs text-accent">{group.eyebrow}</span>
        <h3 className="font-display text-lg font-semibold text-text-primary">
          {group.title}
        </h3>
        <span className="hidden text-xs text-text-muted sm:inline">
          — {group.description}
        </span>
      </motion.div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {group.items.map((item, i) => (
          <SkillCard key={item.name} {...item} index={i} />
        ))}
      </div>
    </div>
  );
}
