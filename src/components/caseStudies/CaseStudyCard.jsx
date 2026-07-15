import { motion } from "framer-motion";
import { CheckCircle2, TrendingUp } from "lucide-react";
import CaseStudyBanner from "./CaseStudyBanner";
import Badge from "../ui/Badge";

export default function CaseStudyCard({ study, index }) {
  const isWarm = study.accent === "warm";

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="glass-panel glow-border overflow-hidden rounded-3xl"
    >
      <CaseStudyBanner
        title={study.title}
        category={study.category}
        accent={study.accent}
      />

      <div className="grid grid-cols-1 gap-10 p-6 sm:p-8 lg:grid-cols-2 lg:gap-14">
        <div className="flex flex-col gap-8">
          <div>
            <h4 className="mb-2 font-mono text-xs uppercase tracking-wide text-text-muted">
              The problem
            </h4>
            <p className="text-sm leading-relaxed text-text-secondary">
              {study.problem}
            </p>
          </div>
          <div>
            <h4 className="mb-2 font-mono text-xs uppercase tracking-wide text-text-muted">
              The solution
            </h4>
            <p className="text-sm leading-relaxed text-text-secondary">
              {study.solution}
            </p>
          </div>
          <div>
            <h4 className="mb-2 font-mono text-xs uppercase tracking-wide text-text-muted">
              My contribution
            </h4>
            <p className="text-sm leading-relaxed text-text-secondary">
              {study.contribution}
            </p>
          </div>

          <div>
            <h4 className="mb-3 font-mono text-xs uppercase tracking-wide text-text-muted">
              Features delivered
            </h4>
            <ul className="grid grid-cols-1 gap-2 xs:grid-cols-2">
              {study.features.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2 text-sm text-text-secondary"
                >
                  <CheckCircle2
                    size={15}
                    className={`mt-0.5 shrink-0 ${
                      isWarm ? "text-warm" : "text-accent"
                    }`}
                  />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div>
            <h4 className="mb-3 font-mono text-xs uppercase tracking-wide text-text-muted">
              Architecture highlights
            </h4>
            <ul className="flex flex-col gap-2.5">
              {study.architecture.map((a) => (
                <li
                  key={a}
                  className="rounded-xl border border-border bg-elevated/40 p-3 text-sm leading-relaxed text-text-secondary"
                >
                  {a}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-mono text-xs uppercase tracking-wide text-text-muted">
              Business impact
            </h4>
            <div className="grid grid-cols-1 gap-3 xs:grid-cols-3">
              {study.impact.map((imp) => (
                <div
                  key={imp.label}
                  className="rounded-xl border border-border bg-elevated/40 p-3"
                >
                  <TrendingUp
                    size={14}
                    className={isWarm ? "text-warm" : "text-accent"}
                  />
                  <p className="mt-2 font-display text-sm font-semibold text-text-primary">
                    {imp.value}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wide text-text-muted">
                    {imp.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-3 font-mono text-xs uppercase tracking-wide text-text-muted">
              Technologies used
            </h4>
            <div className="flex flex-wrap gap-2">
              {study.tech.map((t) => (
                <Badge key={t} tone={isWarm ? "warm" : "accent"}>
                  {t}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
