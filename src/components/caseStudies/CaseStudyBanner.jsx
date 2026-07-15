import { motion } from "framer-motion";

export default function CaseStudyBanner({ title, category, accent }) {
  const isWarm = accent === "warm";

  return (
    <div className="relative h-56 w-full overflow-hidden rounded-t-3xl border-b border-border sm:h-64">
      <div className="absolute inset-0 dot-grid opacity-30" />
      <div
        className={`absolute -top-20 -left-10 h-64 w-64 rounded-full blur-[100px] ${
          isWarm ? "bg-warm/30" : "bg-accent/30"
        }`}
      />
      <div
        className={`absolute -bottom-24 -right-10 h-64 w-64 rounded-full blur-[100px] ${
          isWarm ? "bg-accent/15" : "bg-warm/15"
        }`}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />

      <div className="relative flex h-full flex-col justify-end p-6 sm:p-8">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className={`mb-2 w-fit rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wide ${
            isWarm
              ? "border-warm/30 bg-warm/10 text-warm"
              : "border-accent/30 bg-accent/10 text-accent"
          }`}
        >
          {category}
        </motion.span>
        <motion.h3
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="font-display text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl"
        >
          {title}
        </motion.h3>
      </div>
    </div>
  );
}
