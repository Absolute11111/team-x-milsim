"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  ShieldCheck,
  Target,
  Users,
  Mic,
  Send,
} from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { SPECIALTY_LABELS, Specialty } from "@/lib/types";
import { submitApplication } from "@/lib/actions/recruitment-actions";

const CONDITIONS = [
  { icon: ShieldCheck, title: "Sérieux & assiduité", desc: "Participation régulière aux entraînements et opérations planifiées." },
  { icon: Mic, title: "Micro fonctionnel", desc: "Communication vocale obligatoire pour la coordination tactique." },
  { icon: Target, title: "Expérience appréciée", desc: "Une expérience milsim ou FPS tactique est un plus, non obligatoire." },
  { icon: Users, title: "Esprit d'équipe", desc: "Capacité à suivre les ordres et à s'intégrer dans une escouade." },
];

export default function RecruitmentPage() {
  const [submitted, setSubmitted] = useState(false);
  const [callsign, setCallsign] = useState("");
  const [age, setAge] = useState("");
  const [experience, setExperience] = useState("");
  const [availability, setAvailability] = useState("");
  const [hasMic, setHasMic] = useState(true);
  const [motivation, setMotivation] = useState("");
  const [specialty, setSpecialty] = useState<Specialty>("assaut");

  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await submitApplication({
        callsign,
        age: Number(age),
        experience,
        availability,
        hasMic,
        motivation,
        specialty,
      });
      setSubmitted(true);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur lors de l'envoi de la candidature.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-background pb-24 pt-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Rejoindre l'unité"
          title="Recrutement TEAM X"
          description="TEAM X recrute des opérateurs motivés et disciplinés. Prenez connaissance des conditions ci-dessous avant de déposer votre candidature."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {CONDITIONS.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex gap-4 border border-white/10 bg-white/[0.02] p-5"
            >
              <c.icon className="h-6 w-6 shrink-0 text-olive-400" />
              <div>
                <p className="font-display text-sm font-semibold uppercase tracking-wide">{c.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{c.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="relative mt-16 border border-olive-400/20 bg-white/[0.02] p-6 sm:p-10">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <h2 className="font-display text-xl font-semibold uppercase tracking-wide text-olive-300">
                  Formulaire de candidature
                </h2>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="callsign">Pseudo</Label>
                    <Input id="callsign" required value={callsign} onChange={(e) => setCallsign(e.target.value)} placeholder="Votre pseudo en jeu" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="age">Âge</Label>
                    <Input id="age" type="number" min={13} required value={age} onChange={(e) => setAge(e.target.value)} placeholder="Ex : 21" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="experience">Expérience milsim</Label>
                  <Textarea id="experience" rows={3} value={experience} onChange={(e) => setExperience(e.target.value)} placeholder="Décrivez votre expérience dans des unités milsim ou jeux tactiques..." />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="availability">Disponibilités</Label>
                    <Input id="availability" value={availability} onChange={(e) => setAvailability(e.target.value)} placeholder="Ex : Soirs et week-ends" />
                  </div>
                  <div className="space-y-2">
                    <Label>Spécialité souhaitée</Label>
                    <Select value={specialty} onValueChange={(v) => setSpecialty(v as Specialty)}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {Object.entries(SPECIALTY_LABELS).map(([v, l]) => (
                          <SelectItem key={v} value={v}>{l}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex items-center justify-between border border-white/10 bg-black/20 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Mic className="h-4 w-4 text-olive-400" />
                    <span className="text-sm">Disposez-vous d&apos;un microphone fonctionnel ?</span>
                  </div>
                  <Switch checked={hasMic} onCheckedChange={setHasMic} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="motivation">Motivation</Label>
                  <Textarea id="motivation" rows={4} required value={motivation} onChange={(e) => setMotivation(e.target.value)} placeholder="Pourquoi souhaitez-vous rejoindre TEAM X ?" />
                </div>

                <Button type="submit" size="lg" variant="amber" className="w-full sm:w-auto" disabled={submitting}>
                  <Send className="h-4 w-4" /> {submitting ? "Envoi en cours..." : "Envoyer ma candidature"}
                </Button>
              </motion.form>
            ) : (
              <motion.div
                key="confirm"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center gap-4 py-12 text-center"
              >
                <CheckCircle2 className="h-14 w-14 text-emerald-400" />
                <h2 className="font-display text-2xl font-bold uppercase tracking-wide">
                  Candidature transmise
                </h2>
                <p className="max-w-md text-muted-foreground">
                  Votre dossier a bien été reçu par le commandement de TEAM X, {callsign || "opérateur"}.
                  Un officier reviendra vers vous prochainement pour la suite du processus de sélection.
                </p>
                <Button variant="outline" onClick={() => setSubmitted(false)}>
                  Soumettre une autre candidature
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
