"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { CalendarDays, Crosshair, MessageSquare, Users, Plus, Trash2 } from "lucide-react";
import { EVENT_TYPE_LABELS, EventType, OperationalEvent } from "@/lib/types";
import { createEvent, deleteEvent } from "@/lib/actions/event-actions";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
  const router = useRouter();
  const { data: session } = useSession();
  const isAdmin = session?.user?.role === "admin";
  const [pending, startTransition] = useTransition();
  const [filter, setFilter] = useState<EventType | "all">("all");
  const [open, setOpen] = useState(false);

  const [title, setTitle] = useState("");
  const [type, setType] = useState<EventType>("entrainement");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("19:00");
  const [description, setDescription] = useState("");

  const events = useMemo(() => {
    const list = filter === "all" ? allEvents : allEvents.filter((e) => e.type === filter);
    return [...list].sort((a, b) => a.date.localeCompare(b.date));
  }, [allEvents, filter]);

  function resetForm() {
    setTitle("");
    setType("entrainement");
    setDate("");
    setTime("19:00");
    setDescription("");
  }

  function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      try {
        await createEvent({ title, type, date, time, description });
        toast.success("Événement ajouté au calendrier");
        setOpen(false);
        resetForm();
        router.refresh();
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Erreur lors de la création.");
      }
    });
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      try {
        await deleteEvent(id);
        toast.success("Événement supprimé");
        router.refresh();
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Erreur lors de la suppression.");
      }
    });
  }

  return (
    <div className="min-h-screen bg-background pb-24 pt-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Planning opérationnel"
            title="Calendrier"
            description="Entraînements, missions, événements RP et réunions de commandement à venir pour TEAM X."
          />
          {isAdmin && (
            <Button variant="amber" onClick={() => setOpen(true)}>
              <Plus className="h-4 w-4" /> Planifier un événement
            </Button>
          )}
        </div>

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
                <div className="group border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-olive-400/40">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-olive-400">
                      <Icon className="h-4 w-4" />
                      {formatDate(event.date)} — {event.time}
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={TYPE_VARIANT[event.type]}>{EVENT_TYPE_LABELS[event.type]}</Badge>
                      {isAdmin && (
                        <button
                          onClick={() => handleDelete(event.id)}
                          disabled={pending}
                          className="text-foreground/30 opacity-0 transition-opacity hover:text-red-400 group-hover:opacity-100"
                          aria-label="Supprimer l'événement"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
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

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Planifier un événement</DialogTitle>
            <DialogDescription>
              Entraînement, mission, événement RP ou réunion de commandement.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="event-title">Titre</Label>
              <Input id="event-title" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ex : Entraînement close-quarters" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Type</Label>
                <Select value={type} onValueChange={(v) => setType(v as EventType)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {Object.entries(EVENT_TYPE_LABELS).map(([v, l]) => (
                      <SelectItem key={v} value={v}>{l}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="event-time">Heure</Label>
                <Input id="event-time" type="time" required value={time} onChange={(e) => setTime(e.target.value)} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="event-date">Date</Label>
              <Input id="event-date" type="date" required value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="event-description">Description</Label>
              <Textarea id="event-description" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Détails de l'événement..." />
            </div>
            <Button type="submit" variant="amber" className="w-full" disabled={pending}>
              Ajouter au calendrier
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
