"use client";

import { motion } from "framer-motion";
import { Target, ShieldCheck, Users } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";

const VALUES = [
  {
    icon: Target,
    title: "Precision",
    desc: "Chaque mouvement, chaque tir, chaque décision compte. La précision tactique est au cœur de notre doctrine.",
  },
  {
    icon: ShieldCheck,
    title: "Discipline",
    desc: "Le respect de la chaîne de commandement et des procédures garantit la cohérence et la sécurité de chaque opération.",
  },
  {
    icon: Users,
    title: "Brotherhood",
    desc: "Au-delà du jeu, TEAM X est une fraternité. On progresse, on encaisse et on célèbre ensemble.",
  },
];

export function ValuesSection() {
  return (
    <section className="relative overflow-hidden bg-[#0a0b07] py-24 sm:py-32">
      <div className="absolute inset-0 bg-hud-grid bg-grid opacity-30 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Doctrine"
          title="Nos valeurs opérationnelles"
          align="center"
          className="mb-16"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {VALUES.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group relative overflow-hidden border border-white/10 bg-white/[0.02] p-8 transition-colors hover:border-olive-400/40"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-olive-500/10 blur-2xl transition-opacity opacity-0 group-hover:opacity-100" />
              <v.icon className="h-9 w-9 text-olive-400" strokeWidth={1.5} />
              <h3 className="mt-6 font-display text-2xl font-semibold uppercase tracking-wide text-foreground">
                {v.title}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground">{v.desc}</p>
              <span className="mt-6 block font-mono text-[10px] uppercase tracking-[0.3em] text-olive-500/60">
                Directive 0{i + 1}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
