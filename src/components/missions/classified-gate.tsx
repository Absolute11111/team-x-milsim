"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldAlert, ScanLine, CheckCircle2 } from "lucide-react";
import { HudGrid, ScanlineOverlay } from "@/components/shared/fx-overlays";

type Phase = "locked" | "scanning" | "granted" | "open";

export function ClassifiedGate({ children }: { children: React.ReactNode }) {
  const [phase, setPhase] = useState<Phase>("locked");

  useEffect(() => {
    const cleared = typeof window !== "undefined" && sessionStorage.getItem("teamx-clearance") === "1";
    if (cleared) {
      setPhase("open");
      return;
    }
    const t1 = setTimeout(() => setPhase("scanning"), 700);
    const t2 = setTimeout(() => setPhase("granted"), 2600);
    const t3 = setTimeout(() => {
      sessionStorage.setItem("teamx-clearance", "1");
      setPhase("open");
    }, 3500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <>
      <AnimatePresence>
        {phase !== "open" && (
          <motion.div
            key="gate"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050502]"
          >
            <HudGrid />
            <ScanlineOverlay />
            <div className="relative z-10 flex flex-col items-center gap-6 px-4 text-center">
              <motion.div
                animate={phase === "scanning" ? { rotate: 360 } : {}}
                transition={{ duration: 1.6, repeat: phase === "scanning" ? Infinity : 0, ease: "linear" }}
                className="flex h-20 w-20 items-center justify-center rounded-full border border-olive-400/40"
              >
                {phase === "granted" ? (
                  <CheckCircle2 className="h-9 w-9 text-emerald-400" />
                ) : (
                  <ShieldAlert className="h-9 w-9 text-amber" />
                )}
              </motion.div>

              <div>
                <p className="font-mono text-2xl font-bold uppercase tracking-[0.3em] text-amber">
                  {phase === "locked" && "Classified Access"}
                  {phase === "scanning" && "Analyse en cours"}
                  {phase === "granted" && "Accès accordé"}
                </p>
                <p className="mt-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  {phase === "locked" && "Vérification de l'accréditation requise"}
                  {phase === "scanning" && "Scan biométrique et validation des accréditations..."}
                  {phase === "granted" && "Ouverture du module d'ordres de mission"}
                </p>
              </div>

              {phase === "scanning" && (
                <div className="flex items-center gap-2 text-olive-400">
                  <ScanLine className="h-4 w-4 animate-pulse" />
                  <div className="h-1 w-56 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ x: "-100%" }}
                      animate={{ x: "100%" }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="h-full w-1/2 bg-gradient-to-r from-transparent via-olive-400 to-transparent"
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-3 gap-8 border-t border-white/10 pt-6 font-mono text-[10px] uppercase tracking-widest text-muted-foreground/60">
                <span>Niveau : Secret</span>
                <span>Origine : TEAM X CMD</span>
                <span>Réf : TX-{new Date().getFullYear()}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {phase === "open" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
          {children}
        </motion.div>
      )}
    </>
  );
}
