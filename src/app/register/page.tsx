"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { User, Mail, Lock, ArrowRight, Loader2, AlertTriangle } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { BootSequence } from "@/components/auth/boot-sequence";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { signIn } from "next-auth/react";
import { registerUser } from "@/lib/actions/auth-actions";
import { SPECIALTY_LABELS, Specialty } from "@/lib/types";
import { SQUADS } from "@/lib/mock-data";

type Stage = "boot" | "form" | "auth" | "denied";
type RegisterRole = "recrue" | "operateur";

const REGISTER_ROLE_LABELS: Record<RegisterRole, string> = {
  recrue: "Recrue",
  operateur: "Opérateur",
};

export default function RegisterPage() {
  const [stage, setStage] = useState<Stage>("boot");
  const [callsign, setCallsign] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<RegisterRole>("recrue");
  const [specialty, setSpecialty] = useState<Specialty>("assaut");
  const [squad, setSquad] = useState(SQUADS[0]);
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStage("auth");
    setError("");
    const result = await registerUser({ callsign, email, password, role, specialty, squad });
    if (result.ok) {
      const signInResult = await signIn("credentials", { email, password, redirect: false });
      if (signInResult?.ok) {
        router.push("/dashboard");
        router.refresh();
        return;
      }
    }
    setError(!result.ok ? result.error : "Inscription refusée.");
    setStage("denied");
    setTimeout(() => setStage("form"), 1600);
  }

  return (
    <AuthShell title="Demande d'accréditation" subtitle="Création de compte opérateur">
      <AnimatePresence mode="wait">
        {stage === "boot" && (
          <motion.div key="boot" exit={{ opacity: 0 }}>
            <BootSequence onDone={() => setStage("form")} />
          </motion.div>
        )}

        {(stage === "form" || stage === "denied") && (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, x: stage === "denied" ? [0, -8, 8, -6, 6, 0] : 0 }}
            transition={{ duration: stage === "denied" ? 0.5 : 0.4 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="callsign">Pseudo / Indicatif</Label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-olive-400/60" />
                <Input
                  id="callsign"
                  required
                  value={callsign}
                  onChange={(e) => setCallsign(e.target.value)}
                  placeholder="VIPER-9"
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-olive-400/60" />
                <Input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="operateur@teamx.mil"
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-olive-400/60" />
                <Input
                  id="password"
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••"
                  className="pl-10"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Statut initial</Label>
                <Select value={role} onValueChange={(v) => setRole(v as RegisterRole)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {Object.entries(REGISTER_ROLE_LABELS).map(([value, label]) => (
                      <SelectItem key={value} value={value}>{label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Escouade</Label>
                <Select value={squad} onValueChange={setSquad}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {SQUADS.map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Spécialité souhaitée</Label>
              <Select value={specialty} onValueChange={(v) => setSpecialty(v as Specialty)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {Object.entries(SPECIALTY_LABELS).map(([value, label]) => (
                    <SelectItem key={value} value={value}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <p className="text-xs text-muted-foreground">
              Les rôles Officier et Commandant s&apos;obtiennent sur demande auprès du commandement,
              depuis les réglages de votre compte, une fois inscrit.
            </p>

            {error && (
              <div className="flex items-center gap-2 border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                {error}
              </div>
            )}

            <Button type="submit" variant="amber" className="w-full" size="lg">
              Soumettre la demande <ArrowRight className="h-4 w-4" />
            </Button>

            <p className="text-center text-xs text-muted-foreground">
              Déjà accrédité ?{" "}
              <Link href="/login" className="text-olive-400 hover:underline">
                Se connecter
              </Link>
            </p>
          </motion.form>
        )}

        {stage === "auth" && (
          <motion.div
            key="auth"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center gap-4 py-8 font-mono text-xs uppercase tracking-widest text-olive-300"
          >
            <Loader2 className="h-8 w-8 animate-spin text-olive-400" />
            Création du dossier opérateur...
          </motion.div>
        )}
      </AnimatePresence>
    </AuthShell>
  );
}
