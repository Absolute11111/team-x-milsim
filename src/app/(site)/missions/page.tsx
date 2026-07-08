import { prisma } from "@/lib/prisma";
import { toMission } from "@/lib/mappers";
import { MissionsBrowser } from "@/components/missions/missions-browser";

export const dynamic = "force-dynamic";

export default async function MissionsPage() {
  const rows = await prisma.mission.findMany({
    include: { confirmations: { select: { userId: true } } },
    orderBy: { dateTime: "asc" },
  });
  const missions = rows.map(toMission);

  return <MissionsBrowser missions={missions} />;
}
