import { prisma } from "@/lib/prisma";
import { CalendarBrowser } from "@/components/calendar/calendar-browser";

export const dynamic = "force-dynamic";

export default async function CalendarPage() {
  const rows = await prisma.operationalEvent.findMany({ orderBy: { date: "asc" } });
  const events = rows.map((e) => ({
    id: e.id,
    title: e.title,
    type: e.type,
    date: e.date.toISOString().slice(0, 10),
    time: e.time,
    description: e.description,
  }));

  return <CalendarBrowser events={events} />;
}
