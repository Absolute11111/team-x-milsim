"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LINES = [
  "INITIALISATION DU TERMINAL SÉCURISÉ...",
  "CONNEXION AU RÉSEAU TEAM X...",
  "CHIFFREMENT DU CANAL ÉTABLI [AES-256]",
  "VÉRIFICATION DE L'INTÉGRITÉ DU SYSTÈME... OK",
  "ACCÈS AU MODULE D'AUTHENTIFICATION",
];

export function BootSequence({ onDone }: { onDone: () => void }) {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (visibleLines >= LINES.length) {
      const t = setTimeout(onDone, 500);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setVisibleLines((v) => v + 1), 260);
    return () => clearTimeout(t);
  }, [visibleLines, onDone]);

  return (
    <div className="flex min-h-[280px] w-full flex-col justify-center gap-2 p-8 font-mono text-xs sm:text-sm">
      <AnimatePresence>
        {LINES.slice(0, visibleLines).map((line, i) => (
          <motion.div
            key={line}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 text-olive-400/90"
          >
            <span className="text-olive-500/60">[{String(i + 1).padStart(2, "0")}]</span>
            <span>{line}</span>
            <span className="text-emerald-400">✓</span>
          </motion.div>
        ))}
      </AnimatePresence>
      {visibleLines < LINES.length && (
        <div className="flex items-center gap-2 text-olive-300">
          <span className="text-olive-500/60">[{String(visibleLines + 1).padStart(2, "0")}]</span>
          <span className="caret">&nbsp;</span>
        </div>
      )}
    </div>
  );
}
