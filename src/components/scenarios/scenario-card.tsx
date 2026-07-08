"use client";

import { motion } from "framer-motion";
import { Users, Clock, MapPin } from "lucide-react";
import { Scenario, SCENARIO_TYPE_LABELS } from "@/lib/types";
import { DifficultyBadge } from "@/components/shared/status-badges";
import { Badge } from "@/components/ui/badge";
import { CornerBrackets } from "@/components/shared/corner-brackets";
import { TacticalArt } from "@/components/shared/tactical-art";

const STATUS_VARIANT = {
  brouillon: "muted",
  publie: "success",
  archive: "outline",
} as const;

const STATUS_LABEL = {
  brouillon: "Brouillon",
  publie: "Publié",
  archive: "Archivé",
} as const;

export function ScenarioCard({ scenario, index = 0 }: { scenario: Scenario; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.06 }}
      className="group relative overflow-hidden border border-white/10 bg-white/[0.02] transition-all hover:border-olive-400/40 hover:bg-white/[0.04]"
    >
      <div className="relative h-40 overflow-hidden">
        <TacticalArt
          variant={scenario.coverArt}
          className="absolute inset-0 h-full w-full scale-105 transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b07] via-[#0a0b07]/40 to-transparent" />
        <div className="absolute left-4 top-4 flex gap-2">
          <Badge variant="default">{SCENARIO_TYPE_LABELS[scenario.type]}</Badge>
        </div>
        <div className="absolute right-4 top-4">
          <Badge variant={STATUS_VARIANT[scenario.status]}>{STATUS_LABEL[scenario.status]}</Badge>
        </div>
        <CornerBrackets />
      </div>

      <div className="p-5">
        <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-foreground group-hover:text-olive-300">
          {scenario.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{scenario.context}</p>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-wide text-foreground/60">
          <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-olive-400" /> {scenario.map}</span>
          <span className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5 text-olive-400" /> {scenario.recommendedPlayers}</span>
          <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-olive-400" /> {scenario.estimatedDuration}</span>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3">
          <DifficultyBadge difficulty={scenario.difficulty} />
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            {scenario.createdBy}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
