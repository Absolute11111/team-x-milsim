import { prisma } from "@/lib/prisma";
import { toMember } from "@/lib/mappers";
import { RosterBrowser } from "@/components/roster/roster-browser";

export const dynamic = "force-dynamic";

export default async function RosterPage() {
  const rows = await prisma.user.findMany({ orderBy: { callsign: "asc" } });
  const members = rows.map(toMember);
  const squads = Array.from(new Set(members.map((m) => m.squad))).sort();

  return <RosterBrowser members={members} squads={squads} />;
}
