"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldAlert } from "lucide-react";
import { HudGrid, ScanlineOverlay, VignetteOverlay } from "@/components/shared/fx-overlays";
import { CornerBrackets } from "@/components/shared/corner-brackets";
import { TacticalArt } from "@/components/shared/tactical-art";

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#070805] px-4 py-16">
      <TacticalArt variant="briefing" className="absolute inset-0 h-full w-full opacity-70" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-black" />
      <HudGrid />
      <ScanlineOverlay />
      <VignetteOverlay />

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="relative border border-olive-400/30 bg-black/50 backdrop-blur-xl">
          <CornerBrackets />
          <div className="border-b border-white/10 px-6 py-5">
            <Link href="/" className="mb-4 inline-flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center border border-olive-400/50 bg-olive-500/10 text-olive-300">
                <ShieldAlert className="h-3.5 w-3.5" />
              </span>
              <span className="font-display text-sm font-bold tracking-[0.2em]">
                TEAM<span className="text-olive-400">X</span> {"// TERMINAL"}
              </span>
            </Link>
            <h1 className="font-display text-2xl font-bold uppercase tracking-wide text-foreground">
              {title}
            </h1>
            <p className="mt-1 font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {subtitle}
            </p>
          </div>
          <div className="px-6 py-6">{children}</div>
        </div>
        <p className="mt-6 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground/50">
          Accès non autorisé strictement interdit — Réseau surveillé
        </p>
      </motion.div>
    </div>
  );
}
