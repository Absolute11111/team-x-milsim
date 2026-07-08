import { Users, Crosshair, ScrollText, Clock } from "lucide-react";
import { StatCounter } from "@/components/shared/stat-counter";
import { prisma } from "@/lib/prisma";

export async function StatsSection() {
  const [activeMembers, missionsPlayed, scenariosCreated, hoursAgg] = await Promise.all([
    prisma.user.count(),
    prisma.mission.count(),
    prisma.scenario.count(),
    prisma.user.aggregate({ _sum: { hoursTrained: true } }),
  ]);

  return (
    <section className="relative border-y border-white/10 bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-px overflow-hidden border border-white/10 bg-white/10 lg:grid-cols-4">
          <StatCounter value={activeMembers} label="Membres actifs" icon={<Users className="h-6 w-6" />} />
          <StatCounter value={missionsPlayed} label="Missions jouées" icon={<Crosshair className="h-6 w-6" />} />
          <StatCounter value={scenariosCreated} label="Scénarios créés" icon={<ScrollText className="h-6 w-6" />} />
          <StatCounter value={hoursAgg._sum.hoursTrained ?? 0} suffix="+" label="Heures d'entraînement" icon={<Clock className="h-6 w-6" />} />
        </div>
      </div>
    </section>
  );
}
