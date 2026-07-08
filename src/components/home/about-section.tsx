"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/shared/section-heading";
import { CornerBrackets } from "@/components/shared/corner-brackets";
import { TacticalArt } from "@/components/shared/tactical-art";

export function AboutSection() {
  return (
    <section className="relative bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="Dossier d'unité"
            title="Une unité forgée par la rigueur"
            description="TEAM X est une équipe milsim RP opérant sur Operator, fondée sur des standards tactiques réalistes et un fort esprit de corps. Chaque membre s'engage dans un cadre exigeant : hiérarchie claire, procédures opérationnelles standardisées et scénarios immersifs pensés par la communauté."
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-[4/3] overflow-hidden border border-white/10 bg-black/40"
          >
            <TacticalArt variant="ops-mountain" className="absolute inset-0 h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <CornerBrackets />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-olive-300">
                Dossier N°TX-0001 — Non classifié
              </p>
              <p className="mt-2 font-display text-lg uppercase tracking-wide text-foreground">
                Formation TEAM X — Théâtre Operator
              </p>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 grid gap-6 border-t border-white/10 pt-16 sm:grid-cols-3">
          {[
            {
              title: "Réalisme tactique",
              desc: "Procédures opérationnelles inspirées d'unités réelles, communications radio structurées et gestion RP rigoureuse.",
            },
            {
              title: "Scénarios sur-mesure",
              desc: "Un système de création de scénarios permettant à l'équipe commandement de concevoir des opérations uniques.",
            },
            {
              title: "Esprit de corps",
              desc: "Une communauté soudée où la progression individuelle sert la cohésion collective de l'unité.",
            },
          ].map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="border-l-2 border-olive-500/40 pl-5"
            >
              <h3 className="font-display text-lg uppercase tracking-wide text-foreground">
                {f.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
