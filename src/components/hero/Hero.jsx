import { motion } from "framer-motion";
import { Download, Mail } from "lucide-react";
import { profile } from "../../data/profile";
import { useRotatingText } from "../../hooks/useRotatingText";
import { scrollToId } from "../../utils/helpers";
import ApiTerminal from "./ApiTerminal";
import FloatingTechCards from "./FloatingTechCards";
import StatRow from "./StatRow";
import ScrollIndicator from "./ScrollIndicator";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero() {
  const rotatingRole = useRotatingText(profile.rotatingRoles);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pt-28 pb-16 sm:px-6 lg:pt-24"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div
            variants={item}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1.5 font-mono text-xs text-text-secondary"
          >
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-accent" />
            Available for new opportunities
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-text-primary sm:text-5xl lg:text-6xl"
          >
            Hi, I'm <span className="text-gradient">{profile.name}</span>
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-4 flex h-8 items-center font-mono text-lg text-accent sm:text-xl"
          >
            <span>{rotatingRole}</span>
            <span className="ml-1 animate-blink text-accent">|</span>
          </motion.div>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg"
          >
            {profile.summary}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={profile.resumeUrl}
              download
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-mono text-sm font-medium text-canvas transition-transform hover:-translate-y-0.5"
            >
              <Download size={15} />
              Download Resume
            </a>
            <button
              onClick={() => scrollToId("contact")}
              className="glass-panel inline-flex items-center gap-2 rounded-full px-5 py-3 font-mono text-sm text-text-primary transition-colors hover:border-accent/40 hover:text-accent"
            >
              <Mail size={15} />
              Contact Me
            </button>
          </motion.div>

          <motion.div variants={item}>
            <StatRow />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex items-center justify-center py-6 lg:py-0"
        >
          <FloatingTechCards />
          <ApiTerminal />
        </motion.div>
      </div>

      <ScrollIndicator />
    </section>
  );
}
