"use client";

import { useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { Eye, Pencil, Copy, Archive, Plus, MoreVertical } from "lucide-react";
import { duplicateScenario, setScenarioStatus } from "@/lib/actions/scenario-actions";
import { Difficulty, DIFFICULTY_LABELS, ScenarioType, SCENARIO_TYPE_LABELS, Scenario } from "@/lib/types";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScenarioCard } from "@/components/scenarios/scenario-card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

export function ScenariosBrowser({ scenarios }: { scenarios: Scenario[] }) {
  const router = useRouter();
  const { data: session } = useSession();
  const isAdmin = session?.user?.role === "admin";
  const [, startTransition] = useTransition();
  const [typeFilter, setTypeFilter] = useState<ScenarioType | "all">("all");
  const [difficultyFilter, setDifficultyFilter] = useState<Difficulty | "all">("all");
  const [statusFilter, setStatusFilter] = useState<"all" | Scenario["status"]>("all");
  const [preview, setPreview] = useState<Scenario | null>(null);

  const filtered = useMemo(() => {
    return scenarios.filter((s) => {
      if (typeFilter !== "all" && s.type !== typeFilter) return false;
      if (difficultyFilter !== "all" && s.difficulty !== difficultyFilter) return false;
      if (statusFilter !== "all" && s.status !== statusFilter) return false;
      return true;
    });
  }, [scenarios, typeFilter, difficultyFilter, statusFilter]);

  function handleDuplicate(id: string) {
    startTransition(async () => {
      try {
        await duplicateScenario(id);
        toast.success("Scénario dupliqué");
        router.refresh();
      } catch {
        toast.error("Connexion requise pour dupliquer un scénario.");
      }
    });
  }

  function handleArchive(id: string) {
    startTransition(async () => {
      try {
        await setScenarioStatus(id, "archive");
        toast.success("Scénario archivé");
        router.refresh();
      } catch {
        toast.error("Connexion requise pour archiver un scénario.");
      }
    });
  }

  return (
    <div className="min-h-screen bg-background pb-24 pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Archives tactiques"
            title="Bibliothèque de scénarios"
            description="Explorez les scénarios conçus par le commandement de TEAM X. Filtrez par type, difficulté et statut."
          />
          {isAdmin && (
            <Button variant="amber" asChild>
              <Link href="/scenarios/create">
                <Plus className="h-4 w-4" /> Nouveau scénario
              </Link>
            </Button>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Select value={typeFilter} onValueChange={(v) => setTypeFilter(v as ScenarioType | "all")}>
            <SelectTrigger><SelectValue placeholder="Type" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les types</SelectItem>
              {Object.entries(SCENARIO_TYPE_LABELS).map(([v, l]) => (
                <SelectItem key={v} value={v}>{l}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={difficultyFilter} onValueChange={(v) => setDifficultyFilter(v as Difficulty | "all")}>
            <SelectTrigger><SelectValue placeholder="Difficulté" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes difficultés</SelectItem>
              {Object.entries(DIFFICULTY_LABELS).map(([v, l]) => (
                <SelectItem key={v} value={v}>{l}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as "all" | Scenario["status"])}>
            <SelectTrigger><SelectValue placeholder="Statut" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous statuts</SelectItem>
              <SelectItem value="publie">Publié</SelectItem>
              <SelectItem value="brouillon">Brouillon</SelectItem>
              <SelectItem value="archive">Archivé</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((scenario, i) => (
            <div key={scenario.id} className="relative">
              {isAdmin ? (
                <>
                  <ScenarioCard scenario={scenario} index={i} />
                  <div className="absolute right-3 top-3 z-10">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="flex h-8 w-8 items-center justify-center border border-white/20 bg-black/60 text-foreground backdrop-blur-sm hover:border-olive-400/50">
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setPreview(scenario)}>
                          <Eye className="mr-2 h-4 w-4" /> Voir
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() =>
                            toast("Édition simulée", {
                              description: "L'édition complète serait disponible avec un backend connecté.",
                            })
                          }
                        >
                          <Pencil className="mr-2 h-4 w-4" /> Modifier
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDuplicate(scenario.id)}>
                          <Copy className="mr-2 h-4 w-4" /> Dupliquer
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleArchive(scenario.id)}>
                          <Archive className="mr-2 h-4 w-4" /> Archiver
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </>
              ) : (
                <button className="block w-full text-left" onClick={() => setPreview(scenario)}>
                  <ScenarioCard scenario={scenario} index={i} />
                </button>
              )}
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-20 flex flex-col items-center gap-3 border border-dashed border-white/10 py-20 text-center">
            <p className="font-mono text-sm uppercase tracking-widest text-muted-foreground">
              Aucun scénario ne correspond à ces filtres
            </p>
          </div>
        )}
      </div>

      <Dialog open={!!preview} onOpenChange={(open) => !open && setPreview(null)}>
        <DialogContent className="max-w-2xl">
          {preview && (
            <>
              <DialogHeader>
                <DialogTitle>{preview.name}</DialogTitle>
                <DialogDescription>{SCENARIO_TYPE_LABELS[preview.type]} — {preview.map}</DialogDescription>
              </DialogHeader>
              <div className="max-h-[60vh] space-y-4 overflow-y-auto pr-2 text-sm">
                <p className="text-muted-foreground">{preview.context}</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Joueurs</p>
                    <p>{preview.recommendedPlayers}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Durée</p>
                    <p>{preview.estimatedDuration}</p>
                  </div>
                </div>
                <div>
                  <p className="mb-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Objectifs principaux</p>
                  <ul className="space-y-1">
                    {preview.mainObjectives.map((o) => <li key={o}>— {o}</li>)}
                  </ul>
                </div>
                <div>
                  <p className="mb-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Objectifs secondaires</p>
                  <ul className="space-y-1">
                    {preview.secondaryObjectives.map((o) => <li key={o}>— {o}</li>)}
                  </ul>
                </div>
                <div className="flex flex-wrap gap-2">
                  {preview.factions.map((f) => <Badge key={f} variant="outline">{f}</Badge>)}
                </div>
                {preview.specialRules && (
                  <div>
                    <p className="mb-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Règles particulières</p>
                    <p className="text-muted-foreground">{preview.specialRules}</p>
                  </div>
                )}
                {preview.commandNotes && (
                  <div>
                    <p className="mb-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Notes commandement</p>
                    <p className="text-muted-foreground">{preview.commandNotes}</p>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
