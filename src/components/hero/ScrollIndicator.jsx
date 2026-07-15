import { motion } from "framer-motion";
import { scrollToId } from "../../utils/helpers";

export default function ScrollIndicator() {
  return (
    <motion.button
      onClick={() => scrollToId("about")}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.4, duration: 0.6 }}
      aria-label="Scroll to About section"
      className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-text-muted transition-colors hover:text-accent"
    >
      <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Scroll</span>
      <span className="flex h-9 items-start justify-center rounded-full border border-border-strong p-1" style={{ width: "22px" }}>
        <motion.span
          className="h-1.5 w-1.5 rounded-full bg-accent"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        />
      </span>
    </motion.button>
  );
}
