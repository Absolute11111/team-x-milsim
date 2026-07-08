import Link from "next/link";
import { Shield, Radio, MapPin } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#080905]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center border border-olive-400/50 bg-olive-500/10 text-olive-300">
                <Shield className="h-4.5 w-4.5" />
              </span>
              <span className="font-display text-xl font-bold tracking-[0.15em] text-foreground">
                TEAM<span className="text-olive-400">X</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Unité milsim RP d&apos;élite opérant sur Operator. Précision, discipline et
              fraternité au service d&apos;opérations tactiques immersives.
            </p>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.3em] text-olive-400">
              One Team. One Mission.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/missions" className="text-foreground/70 hover:text-olive-300">Ordres de mission</Link></li>
              <li><Link href="/scenarios" className="text-foreground/70 hover:text-olive-300">Bibliothèque de scénarios</Link></li>
              <li><Link href="/roster" className="text-foreground/70 hover:text-olive-300">Effectifs</Link></li>
              <li><Link href="/calendar" className="text-foreground/70 hover:text-olive-300">Calendrier opérationnel</Link></li>
              <li><Link href="/recruitment" className="text-foreground/70 hover:text-olive-300">Recrutement</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Communications
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-foreground/70">
              <li className="flex items-center gap-2">
                <Radio className="h-4 w-4 text-olive-400" /> Discord — TEAM X Command
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-olive-400" /> Théâtre d&apos;opérations : Operator
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-10" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-muted-foreground sm:flex-row">
          <p>© 2026 TEAM X. Tous droits réservés. Unité fictive à but récréatif (milsim RP).</p>
          <p className="font-mono uppercase tracking-widest">Statut réseau : <span className="text-emerald-400">Opérationnel</span></p>
        </div>
      </div>
    </footer>
  );
}
