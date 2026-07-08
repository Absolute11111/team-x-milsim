import Link from "next/link";
import {
  ScrollText,
  Swords,
  Users,
  CalendarDays,
  Bell,
  Radio,
  Clock,
  Crosshair,
  ArrowRight,
} from "lucide-react";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ROLE_LABELS, SPECIALTY_LABELS, STATUS_LABELS } from "@/lib/types";
import { formatDate, formatTime } from "@/lib/utils";
import { MissionStatusBadge } from "@/components/shared/status-badges";

export const dynamic = "force-dynamic";

const NOTIFICATIONS = [
  { id: 1, text: "Nouveau briefing disponible : OPERATION NIGHTFALL", time: "Il y a 2h" },
  { id: 2, text: "Votre présence est requise pour l'entraînement CQB", time: "Il y a 5h" },
  { id: 3, text: "FALCON a publié un nouveau scénario : Convoi de la Dernière Chance", time: "Hier" },
];

const QUICK_LINKS = [
  { href: "/missions", label: "Ordres de mission", icon: ScrollText },
  { href: "/scenarios/create", label: "Créer un scénario", icon: Swords },
  { href: "/roster", label: "Effectifs", icon: Users },
  { href: "/calendar", label: "Calendrier", icon: CalendarDays },
];

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) return null;

  const [member, upcoming, recentMissions] = await Promise.all([
    prisma.user.findUnique({ where: { id: session.user.id } }),
    prisma.mission.findMany({
      where: { status: { in: ["planifiee", "en_cours"] } },
      orderBy: { dateTime: "asc" },
      take: 3,
    }),
    prisma.mission.findMany({ orderBy: { dateTime: "desc" }, take: 3 }),
  ]);
  if (!member) return null;

  const progress = Math.min(100, member.missionsPlayed * 2 + member.hoursTrained / 10);

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-olive-400">
          Vue d&apos;ensemble
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold uppercase tracking-wide">
          Bienvenue, {member.callsign}
        </h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16 border border-olive-400/30">
                <AvatarFallback className="text-xl">{member.callsign.slice(0, 2)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-display text-xl font-bold">{member.callsign}</p>
                <Badge variant="default" className="mt-1">{ROLE_LABELS[member.role]}</Badge>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-4 text-sm">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Escouade</p>
                <p className="mt-1 font-semibold">{member.squad}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Spécialité</p>
                <p className="mt-1 font-semibold">{SPECIALTY_LABELS[member.specialty]}</p>
              </div>
              <div className="col-span-2">
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Statut</p>
                <div className="mt-1.5 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="text-sm font-semibold text-emerald-300">{STATUS_LABELS[member.status]}</span>
                </div>
              </div>
            </div>

            <div className="mt-5 space-y-3 border-t border-white/10 pt-4">
              <div>
                <div className="mb-1.5 flex justify-between font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  <span>Progression du grade</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-base">
              <Crosshair className="h-4 w-4 text-olive-400" /> Prochaines missions
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/missions">Tout voir <ArrowRight className="ml-1 h-3.5 w-3.5" /></Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcoming.map((m) => (
              <Link
                key={m.id}
                href={`/missions/${m.slug}`}
                className="flex items-center justify-between gap-4 border border-white/10 bg-white/[0.02] px-4 py-3 transition-colors hover:border-olive-400/40"
              >
                <div>
                  <p className="font-display text-sm font-semibold uppercase tracking-wide">{m.name}</p>
                  <p className="mt-1 flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" /> {formatDate(m.dateTime)} — {formatTime(m.dateTime)}
                  </p>
                </div>
                <MissionStatusBadge status={m.status} />
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Radio className="h-4 w-4 text-olive-400" /> Derniers briefings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentMissions.map((m) => (
              <div key={m.id} className="flex items-center justify-between border-b border-white/5 pb-3 last:border-0 last:pb-0">
                <div>
                  <p className="text-sm font-semibold">{m.name}</p>
                  <p className="text-xs text-muted-foreground">{m.summary}</p>
                </div>
                <Button size="sm" variant="outline" asChild>
                  <Link href={`/missions/${m.slug}`}>Lire</Link>
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Bell className="h-4 w-4 text-olive-400" /> Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {NOTIFICATIONS.map((n) => (
              <div key={n.id} className="border-l-2 border-olive-500/40 pl-3">
                <p className="text-sm text-foreground/90">{n.text}</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{n.time}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Accès rapide
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {QUICK_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex flex-col items-center gap-3 border border-white/10 bg-white/[0.02] px-4 py-6 text-center transition-colors hover:border-olive-400/40 hover:bg-white/[0.05]"
            >
              <link.icon className="h-6 w-6 text-olive-400 transition-transform group-hover:scale-110" />
              <span className="font-mono text-[11px] uppercase tracking-widest text-foreground/80">
                {link.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
