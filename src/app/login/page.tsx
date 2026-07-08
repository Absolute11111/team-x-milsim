"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, Mail, ArrowRight, Loader2, AlertTriangle } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { BootSequence } from "@/components/auth/boot-sequence";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { signIn } from "next-auth/react";

type Stage = "boot" | "form" | "auth" | "denied";

export default function LoginPage() {
  const [stage, setStage] = useState<Stage>("boot");
  const [email, setEmail] = useState("commandant@teamx.mil");
  const [password, setPassword] = useState("teamx2026");
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStage("auth");
    setError("");
    const result = await signIn("credentials", { email, password, redirect: false });
    if (result?.ok) {
      router.push("/dashboard");
      router.refresh();
    } else {
      setError("Identifiants invalides. Accès refusé.");
      setStage("denied");
      setTimeout(() => setStage("form"), 1600);
    }
  }

  return (
    <AuthShell title="Accès sécurisé" subtitle="Authentification requise — Niveau 1">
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
            className="space-y-5"
          >
            <div className="space-y-2">
              <Label htmlFor="email">Identifiant / Email</Label>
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
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••"
                  className="pl-10"
                />
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                {error}
              </div>
            )}

            <Button type="submit" variant="amber" className="w-full" size="lg">
              Authentifier <ArrowRight className="h-4 w-4" />
            </Button>

            <p className="text-center text-xs text-muted-foreground">
              Pas encore accrédité ?{" "}
              <Link href="/register" className="text-olive-400 hover:underline">
                Demander un accès
              </Link>
            </p>

            <div className="border-t border-white/10 pt-4 text-center font-mono text-[10px] uppercase tracking-widest text-muted-foreground/50">
              Démo — commandant@teamx.mil / teamx2026
            </div>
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
            Vérification des accréditations en cours...
          </motion.div>
        )}
      </AnimatePresence>
    </AuthShell>
  );
}
