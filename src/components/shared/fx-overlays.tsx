export function GrainOverlay({ opacity = 0.05 }: { opacity?: number }) {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[90] bg-grain mix-blend-overlay"
      style={{ opacity }}
      aria-hidden
    />
  );
}

export function ScanlineOverlay({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      <div
        className="absolute inset-x-0 h-40 bg-gradient-to-b from-transparent via-olive-300/[0.06] to-transparent animate-scanline"
      />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, rgba(255,255,255,0.6) 0px, rgba(255,255,255,0.6) 1px, transparent 1px, transparent 3px)",
        }}
      />
    </div>
  );
}

export function HudGrid({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 bg-hud-grid bg-grid [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)] ${className}`}
      aria-hidden
    />
  );
}

export function VignetteOverlay() {
  return (
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        background:
          "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.75) 100%)",
      }}
      aria-hidden
    />
  );
}
