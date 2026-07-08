"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScanlineOverlay } from "@/components/shared/fx-overlays";
import { TacticalArt } from "@/components/shared/tactical-art";

export function RecruitmentCta() {
  return (
    <section className="relative overflow-hidden bg-[#0a0b07] py-28">
      <TacticalArt variant="ops-mountain" className="absolute inset-0 h-full w-full opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b07] via-[#0a0b07]/80 to-[#0a0b07]/40" />
      <ScanlineOverlay />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto max-w-3xl px-4 text-center"
      >
        <div className="mb-6 flex items-center justify-center gap-3">
          <Radio className="h-4 w-4 text-olive-400" />
          <span className="font-mono text-xs uppercase tracking-[0.35em] text-olive-300">
            Recrutement ouvert
          </span>
        </div>
        <h2 className="font-display text-4xl font-bold uppercase tracking-wide text-foreground sm:text-5xl">
          Votre place est au sein de <span className="text-olive-400">TEAM X</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
          Nous recherchons des opérateurs motivés, disciplinés et prêts à s&apos;investir
          dans une unité milsim RP exigeante. Rejoignez le briefing.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
          <Button size="lg" variant="amber" asChild>
            <Link href="/recruitment">
              Déposer ma candidature <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/register">Créer un compte</Link>
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
