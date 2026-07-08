"use client";

import { motion } from "framer-motion";
import { Crosshair, Clock } from "lucide-react";
import { Member, ROLE_LABELS, SPECIALTY_LABELS } from "@/lib/types";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MemberStatusBadge } from "@/components/shared/status-badges";

export function MemberCard({ member, index = 0 }: { member: Member; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.04 }}
      className="group relative border border-white/10 bg-white/[0.02] p-5 transition-all hover:border-olive-400/40 hover:bg-white/[0.04]"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <Avatar className="h-12 w-12 border border-olive-400/30">
            <AvatarFallback>{member.callsign.slice(0, 2)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-display text-base font-bold uppercase tracking-wide text-foreground">
              {member.callsign}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-widest text-olive-400">
              {ROLE_LABELS[member.role]}
            </p>
          </div>
        </div>
        <MemberStatusBadge status={member.status} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/5 pt-4 text-xs">
        <div>
          <p className="font-mono uppercase tracking-widest text-muted-foreground">Escouade</p>
          <p className="mt-0.5 font-semibold text-foreground/90">{member.squad}</p>
        </div>
        <div>
          <p className="font-mono uppercase tracking-widest text-muted-foreground">Spécialité</p>
          <p className="mt-0.5 font-semibold text-foreground/90">{SPECIALTY_LABELS[member.specialty]}</p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-4 border-t border-white/5 pt-3 font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Crosshair className="h-3.5 w-3.5 text-olive-400" /> {member.missionsPlayed} missions
        </span>
        <span className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-olive-400" /> {member.hoursTrained}h
        </span>
      </div>
    </motion.div>
  );
}
