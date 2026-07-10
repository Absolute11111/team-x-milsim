"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { Save } from "lucide-react";
import { createMission } from "@/lib/actions/mission-actions";
import {
  CoverArt,
  Difficulty,
  DIFFICULTY_LABELS,
  Mission,
  MissionStatus,
  MISSION_STATUS_LABELS,
} from "@/lib/types";
import { SectionHeading } from "@/components/shared/section-heading";
import { MissionCard } from "@/components/missions/mission-card";
import { TacticalArt } from "@/components/shared/tactical-art";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { SQUADS } from "@/lib/mock-data";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const COVER_ARTS: { label: string; value: CoverArt }[] = [
  { label: "Montagne / Ops", value: "ops-mountain" },
  { label: "Zone urbaine", value: "urban" },
  { label: "Complexe industriel", value: "industrial" },
  { label: "Forêt / Vallée", value: "valley" },
  { label: "Port / Maritime", value: "port" },
  { label: "Route / Convoi", value: "convoy" },
  { label: "Extraction", value: "extraction" },
  { label: "Sabotage", value: "sabotage" },
];

export default function CreateMissionPage() {
  const router = useRouter();
  const { data: session, status } = useSession();

  const [name, setName] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [zone, setZone] = useState("");
  const [mainObjective, setMainObjective] = useState("");
  const [secondaryObjectives, setSecondaryObjectives] = useState("");
  const [squadsAssigned, setSquadsAssigned] = useState<string[]>([SQUADS[0]]);
  const [engagementRules, setEngagementRules] = useState("");
  const [recommendedGear, setRecommendedGear] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty>("moyen");
  const [status2, setStatus2] = useState<MissionStatus>("planifiee");
  const [coverArt, setCoverArt] = useState<CoverArt>(COVER_ARTS[0].value);
  const [summary, setSummary] = useState("");
  const [context, setContext] = useState("");
  const [commandBriefing, setCommandBriefing] = useState("");
  const [totalSlots, setTotalSlots] = useState("12");
  const [saving, setSaving] = useState(false);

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
        <h1 className="font-display text-2xl font-bold uppercase tracking-wide">Réservé au commandement</h1>
        <p className="max-w-md text-sm text-muted-foreground">
          Seuls les administrateurs peuvent créer des ordres de mission.
        </p>
      </div>
    );
  }

  function toggleSquad(squad: string) {
    setSquadsAssigned((prev) =>
      prev.includes(squad) ? prev.filter((s) => s !== squad) : [...prev, squad]
    );
  }

  const previewMission: Mission = {
    id: "preview",
    slug: "preview",
    name: name || "Nom de l'opération",
    dateTime: dateTime ? new Date(dateTime).toISOString() : new Date().toISOString(),
    zone: zone || "Zone non définie",
    mainObjective: mainObjective || "Objectif principal à définir",
    secondaryObjectives: secondaryObjectives.split("\n").filter(Boolean),
    squadsAssigned,
    engagementRules: engagementRules.split("\n").filter(Boolean),
    recommendedGear: recommendedGear.split("\n").filter(Boolean),
    difficulty,
    status: status2,
    coverArt,
    summary: summary || "Le résumé de la mission apparaîtra ici.",
    context,
    commandBriefing,
    roles: [],
    timeline: [],
    documents: [],
    confirmedCount: 0,
    totalSlots: Number(totalSlots) || 0,
  };

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !dateTime) {
      toast.error("Le nom et la date/heure sont requis.");
      return;
    }
    setSaving(true);
    try {
      const slug = await createMission({
        name,
        dateTime: new Date(dateTime).toISOString(),
        zone,
        mainObjective,
        secondaryObjectives: secondaryObjectives.split("\n").filter(Boolean),
        squadsAssigned,
        engagementRules: engagementRules.split("\n").filter(Boolean),
        recommendedGear: recommendedGear.split("\n").filter(Boolean),
        difficulty,
        status: status2,
        coverArt,
        summary,
        context,
        commandBriefing,
        totalSlots: Number(totalSlots) || 0,
      });
      toast.success("Ordre de mission créé", { description: `"${name}" est en ligne.` });
      router.push(`/missions/${slug}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur lors de la création.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="min-h-screen bg-background pb-24 pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Commandement"
          title="Nouvel ordre de mission"
          description="Rédigez le briefing opérationnel. L'aperçu se met à jour en temps réel."
        />

        <form onSubmit={handleSave} className="mt-12 grid gap-10 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="name">Nom de l&apos;opération</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex : OPERATION NIGHTFALL" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="datetime">Date et heure</Label>
                <Input id="datetime" type="datetime-local" value={dateTime} onChange={(e) => setDateTime(e.target.value)} required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="zone">Carte / Zone</Label>
                <Input id="zone" value={zone} onChange={(e) => setZone(e.target.value)} placeholder="Ex : Zone Kastovia — Secteur Nord" />
              </div>

              <div className="space-y-2">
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

              <div className="space-y-2">
                <Label>Statut</Label>
                <Select value={status2} onValueChange={(v) => setStatus2(v as MissionStatus)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {Object.entries(MISSION_STATUS_LABELS).map(([v, l]) => (
                      <SelectItem key={v} value={v}>{l}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="slots">Effectif recherché</Label>
                <Input id="slots" type="number" min={1} value={totalSlots} onChange={(e) => setTotalSlots(e.target.value)} />
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label>Escouades assignées</Label>
                <div className="flex flex-wrap gap-2">
                  {SQUADS.map((s) => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => toggleSquad(s)}
                      className={`border px-3 py-1.5 font-mono text-xs uppercase tracking-widest transition-colors ${
                        squadsAssigned.includes(s)
                          ? "border-olive-400 bg-olive-500/15 text-olive-300"
                          : "border-white/15 text-muted-foreground hover:border-white/30"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label>Image de couverture</Label>
                <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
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
              <Label htmlFor="main-objective">Objectif principal</Label>
              <Input id="main-objective" value={mainObjective} onChange={(e) => setMainObjective(e.target.value)} placeholder="Ex : Neutraliser le point de commandement ennemi" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="secondary-objectives">Objectifs secondaires (un par ligne)</Label>
              <Textarea id="secondary-objectives" rows={3} value={secondaryObjectives} onChange={(e) => setSecondaryObjectives(e.target.value)} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="summary">Résumé</Label>
              <Textarea id="summary" rows={3} value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="Résumé court affiché sur les cartes de mission..." />
            </div>

            <div className="space-y-2">
              <Label htmlFor="context">Contexte RP</Label>
              <Textarea id="context" rows={4} value={context} onChange={(e) => setContext(e.target.value)} placeholder="Situation, enjeux, cadre narratif..." />
            </div>

            <div className="space-y-2">
              <Label htmlFor="briefing">Briefing du commandement</Label>
              <Textarea id="briefing" rows={4} value={commandBriefing} onChange={(e) => setCommandBriefing(e.target.value)} placeholder="Message direct du commandement aux opérateurs..." />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="engagement-rules">Règles d&apos;engagement RP (une par ligne)</Label>
                <Textarea id="engagement-rules" rows={3} value={engagementRules} onChange={(e) => setEngagementRules(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gear">Équipement conseillé (un par ligne)</Label>
                <Textarea id="gear" rows={3} value={recommendedGear} onChange={(e) => setRecommendedGear(e.target.value)} />
              </div>
            </div>

            <p className="text-xs text-muted-foreground">
              Les rôles assignés, la timeline et les documents joints pourront être complétés
              ultérieurement.
            </p>

            <Button type="submit" size="lg" variant="amber" disabled={saving}>
              <Save className="h-4 w-4" /> {saving ? "Publication..." : "Publier l'ordre de mission"}
            </Button>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">Aperçu en direct</p>
              <MissionCard mission={previewMission} />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
