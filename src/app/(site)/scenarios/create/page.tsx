"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { Save } from "lucide-react";
import { createScenario } from "@/lib/actions/scenario-actions";
import {
  CoverArt,
  Difficulty,
  DIFFICULTY_LABELS,
  Scenario,
  ScenarioType,
  SCENARIO_TYPE_LABELS,
} from "@/lib/types";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScenarioCard } from "@/components/scenarios/scenario-card";
import { TacticalArt } from "@/components/shared/tactical-art";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const COVER_ARTS: { label: string; value: CoverArt }[] = [
  { label: "Zone urbaine", value: "urban" },
  { label: "Complexe industriel", value: "industrial" },
  { label: "Forêt / Reconnaissance", value: "valley" },
  { label: "Port / Maritime", value: "port" },
  { label: "Route / Convoi", value: "convoy" },
];

export default function CreateScenarioPage() {
  const router = useRouter();
  const { data: session, status } = useSession();

  const [name, setName] = useState("");
  const [type, setType] = useState<ScenarioType>("infiltration");
  const [map, setMap] = useState("");
  const [players, setPlayers] = useState("8-12");
  const [duration, setDuration] = useState("60 min");
  const [difficulty, setDifficulty] = useState<Difficulty>("moyen");
  const [context, setContext] = useState("");
  const [mainObjectives, setMainObjectives] = useState("");
  const [secondaryObjectives, setSecondaryObjectives] = useState("");
  const [factions, setFactions] = useState("TEAM X, Forces hostiles");
  const [specialRules, setSpecialRules] = useState("");
  const [recommendedGear, setRecommendedGear] = useState("");
  const [commandNotes, setCommandNotes] = useState("");
  const [coverArt, setCoverArt] = useState<CoverArt>(COVER_ARTS[0].value);

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background pt-32">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Vérification des accréditations...
        </p>
      </div>
    );
  }

  if (session?.user?.role !== "admin") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-4 pt-32 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-red-400">Accès refusé</p>
        <h1 className="font-display text-2xl font-bold uppercase tracking-wide">
          Réservé au commandement
        </h1>
        <p className="max-w-md text-sm text-muted-foreground">
          Seuls les administrateurs peuvent créer des scénarios. Contactez le commandement si vous
          pensez qu&apos;il s&apos;agit d&apos;une erreur.
        </p>
      </div>
    );
  }

  const previewScenario: Scenario = {
    id: "preview",
    name: name || "Nom du scénario",
    type,
    map: map || "Lieu non défini",
    recommendedPlayers: players,
    estimatedDuration: duration,
    difficulty,
    context: context || "Le contexte RP du scénario apparaîtra ici au fur et à mesure de la rédaction.",
    mainObjectives: mainObjectives.split("\n").filter(Boolean),
    secondaryObjectives: secondaryObjectives.split("\n").filter(Boolean),
    factions: factions.split(",").map((f) => f.trim()).filter(Boolean),
    specialRules,
    recommendedGear,
    commandNotes,
    coverArt,
    status: "brouillon",
    createdBy: session?.user?.callsign ?? "VOUS",
    createdAt: new Date().toISOString().slice(0, 10),
  };

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Le nom du scénario est requis.");
      return;
    }
    if (!session?.user) {
      toast.error("Connexion requise pour créer un scénario.");
      router.push("/login");
      return;
    }
    try {
      await createScenario({
        name,
        type,
        map: map || "Lieu non défini",
        recommendedPlayers: players,
        estimatedDuration: duration,
        difficulty,
        context: context || "Le contexte RP du scénario apparaîtra ici au fur et à mesure de la rédaction.",
        mainObjectives: mainObjectives.split("\n").filter(Boolean),
        secondaryObjectives: secondaryObjectives.split("\n").filter(Boolean),
        factions: factions.split(",").map((f) => f.trim()).filter(Boolean),
        specialRules,
        recommendedGear,
        commandNotes,
        coverArt,
      });
      toast.success("Scénario sauvegardé", {
        description: `"${name}" a été ajouté à la bibliothèque.`,
      });
      router.push("/scenarios");
    } catch {
      toast.error("Impossible de sauvegarder le scénario.");
    }
  }

  return (
    <div className="min-h-screen bg-background pb-24 pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Commandement"
          title="Créateur de scénarios"
          description="Concevez un scénario complet pour la prochaine opération de TEAM X. L'aperçu se met à jour en temps réel."
        />

        <form onSubmit={handleSave} className="mt-12 grid gap-10 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="name">Nom du scénario</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex : Le Siège de Kravenholt" required />
              </div>

              <div className="space-y-2">
                <Label>Type</Label>
                <Select value={type} onValueChange={(v) => setType(v as ScenarioType)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {Object.entries(SCENARIO_TYPE_LABELS).map(([v, l]) => (
                      <SelectItem key={v} value={v}>{l}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="map">Carte / Lieu</Label>
                <Input id="map" value={map} onChange={(e) => setMap(e.target.value)} placeholder="Ex : District de Valos" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="players">Joueurs recommandés</Label>
                <Input id="players" value={players} onChange={(e) => setPlayers(e.target.value)} placeholder="Ex : 8-12" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration">Durée estimée</Label>
                <Input id="duration" value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="Ex : 60 min" />
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label>Niveau de difficulté</Label>
                <Select value={difficulty} onValueChange={(v) => setDifficulty(v as Difficulty)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {Object.entries(DIFFICULTY_LABELS).map(([v, l]) => (
                      <SelectItem key={v} value={v}>{l}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label>Image de couverture</Label>
                <div className="grid grid-cols-5 gap-2">
                  {COVER_ARTS.map((img) => (
                    <button
                      type="button"
                      key={img.value}
                      onClick={() => setCoverArt(img.value)}
                      className={`relative aspect-video overflow-hidden border-2 transition-colors ${
                        coverArt === img.value ? "border-olive-400" : "border-white/10 hover:border-white/30"
                      }`}
                      title={img.label}
                    >
                      <TacticalArt variant={img.value} className="absolute inset-0 h-full w-full" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="context">Contexte RP</Label>
              <Textarea id="context" rows={4} value={context} onChange={(e) => setContext(e.target.value)} placeholder="Décrivez la situation, les enjeux et le cadre narratif du scénario..." />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="main-obj">Objectifs principaux (un par ligne)</Label>
                <Textarea id="main-obj" rows={4} value={mainObjectives} onChange={(e) => setMainObjectives(e.target.value)} placeholder={"Neutraliser la cible\nSécuriser le périmètre"} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="sec-obj">Objectifs secondaires (un par ligne)</Label>
                <Textarea id="sec-obj" rows={4} value={secondaryObjectives} onChange={(e) => setSecondaryObjectives(e.target.value)} placeholder={"Récupérer des renseignements\nÉviter les pertes civiles"} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="factions">Factions impliquées (séparées par une virgule)</Label>
              <Input id="factions" value={factions} onChange={(e) => setFactions(e.target.value)} placeholder="TEAM X, Milice locale" />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="rules">Règles particulières</Label>
                <Textarea id="rules" rows={3} value={specialRules} onChange={(e) => setSpecialRules(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gear">Équipement recommandé</Label>
                <Textarea id="gear" rows={3} value={recommendedGear} onChange={(e) => setRecommendedGear(e.target.value)} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes commandement</Label>
              <Textarea id="notes" rows={3} value={commandNotes} onChange={(e) => setCommandNotes(e.target.value)} placeholder="Notes internes réservées à l'équipe commandement..." />
            </div>

            <Button type="submit" size="lg" variant="amber">
              <Save className="h-4 w-4" /> Sauvegarder le scénario
            </Button>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">Aperçu en direct</p>
              <ScenarioCard scenario={previewScenario} />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
