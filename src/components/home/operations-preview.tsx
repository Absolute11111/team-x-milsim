import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { MissionCard } from "@/components/missions/mission-card";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import { toMission } from "@/lib/mappers";

export async function OperationsPreview() {
  const rows = await prisma.mission.findMany({
    where: { status: { not: "terminee" } },
    include: { confirmations: { select: { userId: true } } },
    orderBy: { dateTime: "asc" },
    take: 3,
  });
  const upcoming = rows.map(toMission);

  return (
    <section className="relative bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Briefing"
            title="Prochaines opérations"
            description="Aperçu des opérations planifiées ou en cours pour TEAM X. Accès complet réservé aux membres accrédités."
          />
          <Button variant="outline" asChild>
            <Link href="/missions">
              Tous les ordres de mission <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {upcoming.map((mission, i) => (
            <MissionCard mission={mission} index={i} key={mission.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
