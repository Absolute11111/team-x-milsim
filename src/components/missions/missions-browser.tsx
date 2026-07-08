"use client";

import { useState } from "react";
import { ClassifiedGate } from "@/components/missions/classified-gate";
import { MissionCard } from "@/components/missions/mission-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Mission, MissionStatus } from "@/lib/types";

const FILTERS: { value: MissionStatus | "all"; label: string }[] = [
  { value: "all", label: "Toutes" },
  { value: "planifiee", label: "Planifiées" },
  { value: "en_cours", label: "En cours" },
  { value: "terminee", label: "Terminées" },
  { value: "brouillon", label: "Brouillons" },
];

export function MissionsBrowser({ missions: allMissions }: { missions: Mission[] }) {
  const [filter, setFilter] = useState<MissionStatus | "all">("all");
  const missions = filter === "all" ? allMissions : allMissions.filter((m) => m.status === filter);

  return (
    <ClassifiedGate>
      <div className="min-h-screen bg-background pb-24 pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Dossier confidentiel"
            title="Ordres de mission"
            description="Liste des opérations planifiées, en cours ou archivées pour TEAM X. Consultez le briefing complet pour chaque opération."
          />

          <Tabs
            value={filter}
            onValueChange={(v) => setFilter(v as MissionStatus | "all")}
            className="mt-10"
          >
            <TabsList className="flex-wrap">
              {FILTERS.map((f) => (
                <TabsTrigger key={f.value} value={f.value}>
                  {f.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {missions.map((m, i) => (
              <MissionCard mission={m} index={i} key={m.id} />
            ))}
          </div>

          {missions.length === 0 && (
            <div className="mt-20 flex flex-col items-center gap-3 border border-dashed border-white/10 py-20 text-center">
              <p className="font-mono text-sm uppercase tracking-widest text-muted-foreground">
                Aucun ordre de mission dans cette catégorie
              </p>
            </div>
          )}
        </div>
      </div>
    </ClassifiedGate>
  );
}
