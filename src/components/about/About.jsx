import { motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import InfoCard from "./InfoCard";
import HighlightTimeline from "./HighlightTimeline";
import { aboutInfoCards, profile } from "../../data/profile";

export default function About() {
  return (
    <section id="about" className="relative px-4 py-28 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="ABOUT · 000_intro.md"
          title="Backend engineering, built for scale."
          description={profile.summary}
        />

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.55fr_0.45fr]">
          <div>
            <h3 className="mb-8 font-mono text-xs uppercase tracking-wide text-text-muted">
              Career timeline
            </h3>
            <HighlightTimeline />
          </div>

          <div className="grid grid-cols-1 gap-4 xs:grid-cols-2">
            {aboutInfoCards.map((card, i) => (
              <InfoCard key={card.title} {...card} index={i} />
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="glass-panel col-span-full rounded-2xl border-accent/20 p-5"
            >
              <p className="font-mono text-xs uppercase tracking-wide text-accent">
                Currently open to
              </p>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                Backend and full-stack roles building SaaS products, API
                platforms, or AI-integrated systems — remote or Bangalore-based.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
