import { cn } from "../../utils/helpers";

export default function Badge({ children, tone = "neutral", className }) {
  const tones = {
    neutral:
      "border-border bg-elevated/60 text-text-secondary",
    accent: "border-accent/30 bg-accent/10 text-accent",
    warm: "border-warm/30 bg-warm/10 text-warm",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs tracking-tight",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
