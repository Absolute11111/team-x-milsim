"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown, ShieldCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScanlineOverlay, HudGrid } from "@/components/shared/fx-overlays";
import { TacticalArt } from "@/components/shared/tactical-art";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#0a0b07]">
      <TacticalArt variant="ops-mountain" className="absolute inset-0 h-full w-full opacity-90" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80" />
      <div
        className="absolute inset-0 opacity-70 mix-blend-screen"
        style={{
          background:
            "radial-gradient(circle at 50% 30%, rgba(143,154,86,0.12), transparent 55%)",
        }}
        aria-hidden
      />
      <HudGrid />
      <ScanlineOverlay />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 py-32 text-center"
      >
        <motion.div
          variants={item}
          className="mb-8 flex items-center gap-3 border border-olive-400/40 bg-black/30 px-4 py-1.5 backdrop-blur-sm"
        >
          <ShieldCheck className="h-3.5 w-3.5 text-olive-400" />
          <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-olive-300">
            Unité milsim RP — Operator
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="font-display text-6xl font-bold uppercase leading-[0.95] tracking-wide text-foreground sm:text-8xl"
        >
          TEAM<span className="text-olive-400 text-glow">X</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 font-mono text-sm uppercase tracking-[0.4em] text-foreground/70 sm:text-base"
        >
          One Team. <span className="text-amber">One Mission.</span>
        </motion.p>

        <motion.p
          variants={item}
          className="mt-6 max-w-xl text-balance text-muted-foreground"
        >
          Plateforme opérationnelle officielle de TEAM X. Missions, scénarios et
          effectifs d&apos;une unité d&apos;intervention milsim RP d&apos;élite.
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button size="lg" variant="amber" asChild>
            <Link href="/recruitment">
              Rejoindre l&apos;unité <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/missions">Accéder au briefing</Link>
          </Button>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-16 grid grid-cols-3 gap-6 border-t border-white/10 pt-8 font-mono text-[11px] uppercase tracking-widest text-foreground/50 sm:gap-12"
        >
          <span>Discipline</span>
          <span className="text-olive-400">Précision</span>
          <span>Fraternité</span>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-foreground/40"
      >
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </motion.div>
    </section>
  );
}
