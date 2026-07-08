"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarClock, MapPin, Users2 } from "lucide-react";
import { Mission } from "@/lib/types";
import { formatDate, formatTime } from "@/lib/utils";
import { MissionStatusBadge, DifficultyBadge } from "@/components/shared/status-badges";
import { CornerBrackets } from "@/components/shared/corner-brackets";
import { TacticalArt } from "@/components/shared/tactical-art";

export function MissionCard({ mission, index = 0 }: { mission: Mission; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        href={`/missions/${mission.slug}`}
        className="group relative block overflow-hidden border border-white/10 bg-white/[0.02] transition-all hover:border-olive-400/40 hover:bg-white/[0.04]"
      >
        <div className="relative h-44 overflow-hidden">
          <TacticalArt
            variant={mission.coverArt}
            className="absolute inset-0 h-full w-full scale-105 transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b07] via-[#0a0b07]/40 to-transparent" />
          <div className="absolute left-4 top-4">
            <MissionStatusBadge status={mission.status} />
          </div>
          <div className="absolute right-4 top-4">
            <DifficultyBadge difficulty={mission.difficulty} />
          </div>
          <CornerBrackets />
        </div>

        <div className="p-5">
          <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-foreground group-hover:text-olive-300">
            {mission.name}
          </h3>
          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{mission.summary}</p>

          <div className="mt-4 space-y-2 font-mono text-xs uppercase tracking-wide text-foreground/60">
            <div className="flex items-center gap-2">
              <CalendarClock className="h-3.5 w-3.5 text-olive-400" />
              {formatDate(mission.dateTime)} — {formatTime(mission.dateTime)}
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-olive-400" />
              {mission.zone}
            </div>
            <div className="flex items-center gap-2">
              <Users2 className="h-3.5 w-3.5 text-olive-400" />
              {mission.confirmedCount}/{mission.totalSlots} confirmés — {mission.squadsAssigned.join(", ")}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
