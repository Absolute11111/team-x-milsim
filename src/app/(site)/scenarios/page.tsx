import { prisma } from "@/lib/prisma";
import { toScenario } from "@/lib/mappers";
import { ScenariosBrowser } from "@/components/scenarios/scenarios-browser";

export const dynamic = "force-dynamic";

export default async function ScenariosPage() {
  const rows = await prisma.scenario.findMany({ orderBy: { createdAt: "desc" } });
  const scenarios = rows.map(toScenario);

  return <ScenariosBrowser scenarios={scenarios} />;
}
