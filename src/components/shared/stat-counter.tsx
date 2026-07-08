"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";

export function StatCounter({
  value,
  suffix = "",
  label,
  icon,
}: {
  value: number;
  suffix?: string;
  label: string;
  icon?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative flex flex-col items-center gap-2 border border-white/10 bg-white/[0.02] px-6 py-8 text-center backdrop-blur-sm"
    >
      {icon && <div className="mb-1 text-olive-400">{icon}</div>}
      <span className="font-display text-4xl font-bold tabular-nums text-foreground sm:text-5xl">
        {display.toLocaleString("fr-FR")}
        <span className="text-olive-400">{suffix}</span>
      </span>
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </span>
    </motion.div>
  );
}
