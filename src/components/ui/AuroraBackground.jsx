export default function AuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-canvas"
    >
      {/* base dot grid, evokes an API dashboard / status board */}
      <div className="absolute inset-0 dot-grid opacity-40 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_10%,transparent_75%)]" />

      <div className="animate-aurora absolute -top-40 left-1/4 h-[36rem] w-[36rem] rounded-full bg-accent/20 blur-[140px]" />
      <div className="animate-aurora absolute top-1/3 -right-24 h-[30rem] w-[30rem] rounded-full bg-warm/15 blur-[140px] [animation-delay:4s]" />
      <div className="animate-aurora absolute bottom-0 left-1/3 h-[28rem] w-[28rem] rounded-full bg-accent-dim/10 blur-[140px] [animation-delay:8s]" />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-canvas/40 to-canvas" />
    </div>
  );
}
