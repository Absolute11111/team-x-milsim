"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { Plus, Trash2 } from "lucide-react";
import { ClassifiedGate } from "@/components/missions/classified-gate";
import { MissionCard } from "@/components/missions/mission-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Mission, MissionStatus } from "@/lib/types";
import { deleteMission } from "@/lib/actions/mission-actions";

const FILTERS: { value: MissionStatus | "all"; label: string }[] = [
  { value: "all", label: "Toutes" },
  { value: "planifiee", label: "Planifiées" },
  { value: "en_cours", label: "En cours" },
  { value: "terminee", label: "Terminées" },
  { value: "brouillon", label: "Brouillons" },
];

export function MissionsBrowser({ missions: allMissions }: { missions: Mission[] }) {
  const router = useRouter();
  const { data: session } = useSession();
  const isAdmin = session?.user?.role === "admin";
  const [pending, startTransition] = useTransition();
  const [filter, setFilter] = useState<MissionStatus | "all">("all");
  const missions = filter === "all" ? allMissions : allMissions.filter((m) => m.status === filter);

  function handleDelete(id: string, name: string) {
    if (!confirm(`Supprimer définitivement "${name}" ?`)) return;
    startTransition(async () => {
      try {
        await deleteMission(id);
        toast.success("Ordre de mission supprimé");
        router.refresh();
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Erreur lors de la suppression.");
      }
    });
  }

  return (
    <ClassifiedGate>
      <div className="min-h-screen bg-background pb-24 pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Dossier confidentiel"
              title="Ordres de mission"
              description="Liste des opérations planifiées, en cours ou archivées pour TEAM X. Consultez le briefing complet pour chaque opération."
            />
            {isAdmin && (
              <Button variant="amber" asChild>
                <Link href="/missions/create">
                  <Plus className="h-4 w-4" /> Nouvel ordre de mission
                </Link>
              </Button>
            )}
          </div>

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
              <div key={m.id} className="relative">
                <MissionCard mission={m} index={i} />
                {isAdmin && (
                  <button
                    onClick={() => handleDelete(m.id, m.name)}
                    disabled={pending}
                    className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center border border-white/20 bg-black/60 text-foreground/80 backdrop-blur-sm hover:border-red-400/50 hover:text-red-400"
                    aria-label="Supprimer la mission"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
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
