import { notFound } from "next/navigation";
import { FileText, MapPin, Radio, Shield, Target, Users2 } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { CoverArt, Specialty, SPECIALTY_LABELS } from "@/lib/types";
import { formatDate, formatTime } from "@/lib/utils";
import { MissionStatusBadge, DifficultyBadge } from "@/components/shared/status-badges";
import { CornerBrackets } from "@/components/shared/corner-brackets";
import { TacticalArt } from "@/components/shared/tactical-art";
import { MissionActions } from "@/components/missions/mission-actions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

type MissionRole = { specialty: Specialty; assignedTo?: string };
type TimelineItem = { time: string; label: string };
type DocumentItem = { name: string; type: string };

export const dynamic = "force-dynamic";

export default async function MissionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [mission, session] = await Promise.all([
    prisma.mission.findUnique({ where: { slug }, include: { confirmations: true } }),
    auth(),
  ]);
  if (!mission) notFound();

  const roles = mission.roles as unknown as MissionRole[];
  const timeline = mission.timeline as unknown as TimelineItem[];
  const documents = mission.documents as unknown as DocumentItem[];
  const alreadyConfirmed = session?.user
    ? mission.confirmations.some((c) => c.userId === session.user.id)
    : false;

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="relative h-[50vh] min-h-[380px] w-full overflow-hidden">
        <TacticalArt variant={mission.coverArt as CoverArt} className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-black/40" />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-10 sm:px-6 lg:px-8">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <MissionStatusBadge status={mission.status} />
            <DifficultyBadge difficulty={mission.difficulty} />
            <Badge variant="muted">DOSSIER TX-{mission.id.slice(-8).toUpperCase()}</Badge>
          </div>
          <h1 className="font-display text-4xl font-bold uppercase tracking-wide text-foreground sm:text-6xl">
            {mission.name}
          </h1>
          <div className="mt-4 flex flex-wrap gap-6 font-mono text-xs uppercase tracking-widest text-foreground/70">
            <span className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-olive-400" /> {mission.zone}
            </span>
            <span className="flex items-center gap-2">
              <Users2 className="h-3.5 w-3.5 text-olive-400" />
              {mission.confirmations.length}/{mission.totalSlots} confirmés
            </span>
            <span>{formatDate(mission.dateTime)} — {formatTime(mission.dateTime)}</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="space-y-10 lg:col-span-2">
            <section>
              <h2 className="font-display text-xl font-semibold uppercase tracking-wide text-olive-300">Résumé</h2>
              <p className="mt-3 text-muted-foreground">{mission.summary}</p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold uppercase tracking-wide text-olive-300">Contexte RP</h2>
              <p className="mt-3 text-muted-foreground">{mission.context}</p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-xl font-semibold uppercase tracking-wide text-olive-300">Objectifs</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="border border-white/10 bg-white/[0.02] p-4">
                  <p className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber">
                    <Target className="h-3.5 w-3.5" /> Objectif principal
                  </p>
                  <p className="text-sm text-foreground/90">{mission.mainObjective}</p>
                </div>
                <div className="border border-white/10 bg-white/[0.02] p-4">
                  <p className="mb-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    Objectifs secondaires
                  </p>
                  <ul className="space-y-1.5 text-sm text-foreground/80">
                    {mission.secondaryObjectives.map((o) => (
                      <li key={o} className="flex gap-2">
                        <span className="text-olive-400">—</span> {o}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <section className="border border-olive-400/20 bg-olive-500/[0.04] p-6">
              <h2 className="mb-3 flex items-center gap-2 font-display text-xl font-semibold uppercase tracking-wide text-olive-300">
                <Radio className="h-5 w-5" /> Briefing du commandement
              </h2>
              <p className="whitespace-pre-line text-sm leading-relaxed text-foreground/90">
                {mission.commandBriefing}
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-xl font-semibold uppercase tracking-wide text-olive-300">
                Règles d&apos;engagement RP
              </h2>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {mission.engagementRules.map((r) => (
                  <li key={r} className="flex gap-2">
                    <Shield className="mt-0.5 h-3.5 w-3.5 shrink-0 text-olive-400" /> {r}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="mb-4 font-display text-xl font-semibold uppercase tracking-wide text-olive-300">
                Timeline de mission
              </h2>
              <div className="space-y-0">
                {timeline.map((t, i) => (
                  <div key={t.time} className="relative flex gap-4 pb-6 last:pb-0">
                    <div className="flex flex-col items-center">
                      <span className="flex h-3 w-3 shrink-0 rounded-full border-2 border-olive-400 bg-background" />
                      {i < timeline.length - 1 && (
                        <span className="w-px flex-1 bg-white/10" />
                      )}
                    </div>
                    <div className="-mt-1 pb-2">
                      <p className="font-mono text-xs uppercase tracking-widest text-amber">{t.time}</p>
                      <p className="text-sm text-foreground/90">{t.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="mb-4 font-display text-xl font-semibold uppercase tracking-wide text-olive-300">
                Carte tactique
              </h2>
              <div className="relative aspect-video overflow-hidden border border-white/10 bg-[#0d0f0a]">
                <div className="absolute inset-0 bg-hud-grid bg-grid opacity-40" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    [ Carte tactique classifiée — {mission.zone} ]
                  </p>
                </div>
                <CornerBrackets />
              </div>
            </section>

            <MissionActions missionId={mission.id} slug={mission.slug} alreadyConfirmed={alreadyConfirmed} />
          </div>

          <aside className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Escouades assignées</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {mission.squadsAssigned.map((s) => (
                  <Badge key={s} variant="default">{s}</Badge>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Rôles assignés</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {roles.map((r) => (
                  <div key={r.specialty} className="flex items-center justify-between border-b border-white/5 pb-2 text-sm last:border-0">
                    <span className="text-muted-foreground">{SPECIALTY_LABELS[r.specialty]}</span>
                    <span className={r.assignedTo ? "font-semibold text-foreground" : "font-mono text-xs uppercase text-amber"}>
                      {r.assignedTo || "Vacant"}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Équipement conseillé</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {mission.recommendedGear.map((g) => (
                  <Badge key={g} variant="outline">{g}</Badge>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm">
                  <FileText className="h-4 w-4 text-olive-400" /> Documents joints
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {documents.map((d) => (
                  <div key={d.name} className="flex items-center justify-between text-sm">
                    <span className="text-foreground/80">{d.name}</span>
                    <Badge variant="muted">{d.type}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </aside>
        </div>
        <Separator className="mt-16" />
      </div>
    </div>
  );
}
