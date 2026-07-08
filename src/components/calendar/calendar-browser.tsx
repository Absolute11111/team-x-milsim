"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Crosshair, MessageSquare, Users } from "lucide-react";
import { EVENT_TYPE_LABELS, EventType, OperationalEvent } from "@/lib/types";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatDate } from "@/lib/utils";

const TYPE_ICON: Record<EventType, typeof CalendarDays> = {
  entrainement: Crosshair,
  mission: CalendarDays,
  rp: MessageSquare,
  reunion: Users,
};

const TYPE_VARIANT: Record<EventType, "default" | "amber" | "outline" | "muted"> = {
  entrainement: "default",
  mission: "amber",
  rp: "outline",
  reunion: "muted",
};

export function CalendarBrowser({ events: allEvents }: { events: OperationalEvent[] }) {
  const [filter, setFilter] = useState<EventType | "all">("all");

  const events = useMemo(() => {
    const list = filter === "all" ? allEvents : allEvents.filter((e) => e.type === filter);
    return [...list].sort((a, b) => a.date.localeCompare(b.date));
  }, [allEvents, filter]);

  return (
    <div className="min-h-screen bg-background pb-24 pt-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Planning opérationnel"
          title="Calendrier"
          description="Entraînements, missions, événements RP et réunions de commandement à venir pour TEAM X."
        />

        <Tabs value={filter} onValueChange={(v) => setFilter(v as EventType | "all")} className="mt-10">
          <TabsList className="flex-wrap">
            <TabsTrigger value="all">Tout</TabsTrigger>
            {Object.entries(EVENT_TYPE_LABELS).map(([v, l]) => (
              <TabsTrigger key={v} value={v}>{l}</TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className="relative mt-12 space-y-0 border-l border-white/10 pl-8">
          {events.map((event, i) => {
            const Icon = TYPE_ICON[event.type];
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="relative pb-10 last:pb-0"
              >
                <span className="absolute -left-[calc(2rem+5px)] top-1 flex h-3 w-3 items-center justify-center rounded-full border-2 border-olive-400 bg-background" />
                <div className="border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-olive-400/40">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-olive-400">
                      <Icon className="h-4 w-4" />
                      {formatDate(event.date)} — {event.time}
                    </div>
                    <Badge variant={TYPE_VARIANT[event.type]}>{EVENT_TYPE_LABELS[event.type]}</Badge>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold uppercase tracking-wide">
                    {event.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{event.description}</p>
                </div>
              </motion.div>
            );
          })}

          {events.length === 0 && (
            <div className="flex flex-col items-center gap-3 border border-dashed border-white/10 py-20 text-center">
              <p className="font-mono text-sm uppercase tracking-widest text-muted-foreground">
                Aucun événement planifié dans cette catégorie
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
