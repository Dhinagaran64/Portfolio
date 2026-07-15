import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STEPS = [
  { type: "cmd", text: "POST /api/v1/leads/summarize" },
  { type: "line", text: "authenticating tenant…", delay: 350 },
  { type: "line", text: "streaming transcript → assemblyai", delay: 550 },
  { type: "line", text: "extracting summary → claude", delay: 550 },
  {
    type: "json",
    delay: 500,
    text: `{
  "status": 200,
  "lead_score": 87,
  "sentiment": "positive",
  "next_action": "schedule_demo",
  "latency_ms": 412
}`,
  },
];

export default function ApiTerminal() {
  const [visibleSteps, setVisibleSteps] = useState(0);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    setVisibleSteps(0);
    let cancelled = false;
    let idx = 0;

    const run = () => {
      if (cancelled) return;
      idx += 1;
      setVisibleSteps(idx);
      if (idx < STEPS.length) {
        setTimeout(run, STEPS[idx]?.delay ?? 500);
      } else {
        setTimeout(() => {
          if (!cancelled) setCycle((c) => c + 1);
        }, 3200);
      }
    };

    const initialDelay = setTimeout(run, 500);
    return () => {
      cancelled = true;
      clearTimeout(initialDelay);
    };
  }, [cycle]);

  const responseVisible = visibleSteps >= STEPS.length;

  return (
    <div className="glass-panel glow-border w-full max-w-md rounded-2xl p-0 shadow-2xl shadow-black/40">
      {/* window chrome */}
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-[11px] text-text-muted">
          api-console — zsh
        </span>
        <span
          className={`ml-auto flex items-center gap-1.5 rounded-full px-2 py-0.5 font-mono text-[10px] transition-colors ${
            responseVisible
              ? "bg-accent/10 text-accent"
              : "bg-elevated-2 text-text-muted"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              responseVisible ? "animate-pulse-dot bg-accent" : "bg-text-muted"
            }`}
          />
          {responseVisible ? "200 OK" : "connecting"}
        </span>
      </div>

      <div className="min-h-[260px] p-4 font-mono text-[12.5px] leading-relaxed sm:text-[13px]">
        <AnimatePresence mode="popLayout">
          {STEPS.slice(0, visibleSteps).map((step, i) => (
            <motion.div
              key={`${cycle}-${i}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mb-1.5"
            >
              {step.type === "cmd" && (
                <div className="text-text-primary">
                  <span className="text-accent">➜</span>{" "}
                  <span className="text-warm">curl</span> {step.text}
                </div>
              )}
              {step.type === "line" && (
                <div className="text-text-muted">// {step.text}</div>
              )}
              {step.type === "json" && (
                <pre className="mt-2 whitespace-pre-wrap rounded-lg border border-border bg-canvas/60 p-3 text-accent">
                  {step.text}
                </pre>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
        {visibleSteps < STEPS.length && (
          <span className="text-accent animate-blink">▍</span>
        )}
      </div>
    </div>
  );
}
