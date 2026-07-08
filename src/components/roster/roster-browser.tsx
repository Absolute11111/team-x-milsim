"use client";

import { useMemo, useState } from "react";
import { Role, ROLE_LABELS, Member } from "@/lib/types";
import { SectionHeading } from "@/components/shared/section-heading";
import { MemberCard } from "@/components/roster/member-card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StatCounter } from "@/components/shared/stat-counter";
import { Users, ShieldCheck, Radio } from "lucide-react";

export function RosterBrowser({ members, squads }: { members: Member[]; squads: string[] }) {
  const [squadFilter, setSquadFilter] = useState<string>("all");
  const [roleFilter, setRoleFilter] = useState<Role | "all">("all");

  const filtered = useMemo(() => {
    return members.filter((m) => {
      if (squadFilter !== "all" && m.squad !== squadFilter) return false;
      if (roleFilter !== "all" && m.role !== roleFilter) return false;
      return true;
    });
  }, [members, squadFilter, roleFilter]);

  const available = members.filter((m) => m.status === "disponible").length;

  return (
    <div className="min-h-screen bg-background pb-24 pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Registre officiel"
          title="Effectifs de TEAM X"
          description="Consultez la liste complète des opérateurs de l'unité, leur grade, leur escouade et leur spécialité."
        />

        <div className="mt-10 grid grid-cols-3 gap-px overflow-hidden border border-white/10 bg-white/10">
          <StatCounter value={members.length} label="Effectif total" icon={<Users className="h-6 w-6" />} />
          <StatCounter value={available} label="Disponibles" icon={<ShieldCheck className="h-6 w-6" />} />
          <StatCounter value={squads.length} label="Escouades" icon={<Radio className="h-6 w-6" />} />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Select value={squadFilter} onValueChange={setSquadFilter}>
            <SelectTrigger><SelectValue placeholder="Escouade" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes les escouades</SelectItem>
              {squads.map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={roleFilter} onValueChange={(v) => setRoleFilter(v as Role | "all")}>
            <SelectTrigger><SelectValue placeholder="Rôle" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les rôles</SelectItem>
              {Object.entries(ROLE_LABELS).map(([v, l]) => (
                <SelectItem key={v} value={v}>{l}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((member, i) => (
            <MemberCard member={member} index={i} key={member.id} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-20 flex flex-col items-center gap-3 border border-dashed border-white/10 py-20 text-center">
            <p className="font-mono text-sm uppercase tracking-widest text-muted-foreground">
              Aucun opérateur ne correspond à ces critères
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
