import { motion } from "framer-motion";

export default function ContactInfoCard({ icon: Icon, label, value, href, index }) {
  const content = (
    <>
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-elevated-2 text-accent transition-colors group-hover:bg-accent/10">
        <Icon size={17} />
      </div>
      <div>
        <p className="font-mono text-[11px] uppercase tracking-wide text-text-muted">
          {label}
        </p>
        <p className="mt-0.5 text-sm font-medium text-text-primary">{value}</p>
      </div>
    </>
  );

  const classes =
    "group glass-panel glow-border flex items-center gap-3 rounded-2xl p-4 transition-transform hover:-translate-y-1";

  const motionProps = {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-40px" },
    transition: { duration: 0.45, delay: index * 0.08 },
  };

  if (href) {
    return (
      <motion.a href={href} target="_blank" rel="noreferrer" className={classes} {...motionProps}>
        {content}
      </motion.a>
    );
  }

  return (
    <motion.div className={classes} {...motionProps}>
      {content}
    </motion.div>
  );
}
