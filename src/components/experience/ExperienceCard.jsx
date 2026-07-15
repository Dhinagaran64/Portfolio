import { motion } from "framer-motion";
import { MapPin, Calendar } from "lucide-react";
import Badge from "../ui/Badge";

export default function ExperienceCard({ exp, index }) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="relative pl-16 md:pl-0"
    >
      <div className="md:grid md:grid-cols-2 md:items-start md:gap-10">
        <div className={`hidden md:block ${isEven ? "" : "md:order-2"}`} />

        <div className={isEven ? "" : "md:order-1 md:text-right"}>
          <div className="glass-panel glow-border rounded-2xl p-6">
            <div
              className={`mb-3 flex items-center gap-3 ${
                isEven ? "" : "md:flex-row-reverse"
              }`}
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-elevated-2 font-display text-sm font-semibold text-accent">
                {exp.initials}
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-text-primary">
                  {exp.role}
                </h3>
                <p className="text-sm text-text-secondary">{exp.company}</p>
              </div>
            </div>

            <div
              className={`mb-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-text-muted ${
                isEven ? "" : "md:justify-end"
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Calendar size={12} />
                {exp.duration}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin size={12} />
                {exp.location}
              </span>
            </div>

            <ul
              className={`mb-5 flex flex-col gap-2 ${
                isEven ? "" : "md:items-end"
              }`}
            >
              {exp.achievements.map((a) => (
                <li
                  key={a}
                  className={`max-w-md text-sm leading-relaxed text-text-secondary ${
                    isEven ? "" : "md:text-right"
                  }`}
                >
                  <span className="text-accent">▸ </span>
                  {a}
                </li>
              ))}
            </ul>

            <div
              className={`flex flex-wrap gap-2 ${
                isEven ? "" : "md:justify-end"
              }`}
            >
              {exp.tech.map((t) => (
                <Badge key={t}>{t}</Badge>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* timeline node — mobile */}
      <span className="absolute top-6 left-5 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-canvas bg-accent md:hidden" />
      {/* timeline node — desktop, centered */}
      <span className="absolute top-9 left-1/2 hidden h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-canvas bg-accent shadow-[0_0_0_4px_rgba(94,234,212,0.12)] md:block" />
    </motion.div>
  );
}
