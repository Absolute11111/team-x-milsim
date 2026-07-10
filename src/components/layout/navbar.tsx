"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Menu, X, Shield, ChevronDown, LogOut, LayoutDashboard, Settings, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSession, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ROLE_LABELS } from "@/lib/types";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/missions", label: "Ordres de mission" },
  { href: "/scenarios", label: "Scénarios" },
  { href: "/roster", label: "Effectifs" },
  { href: "/calendar", label: "Calendrier" },
  { href: "/recruitment", label: "Recrutement" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();
  const user = session?.user;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/10 bg-background/85 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-black/60 to-transparent"
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center border border-olive-400/50 bg-olive-500/10 text-olive-300 transition-colors group-hover:bg-olive-500/20">
            <Shield className="h-4.5 w-4.5" />
          </span>
          <span className="font-display text-xl font-bold tracking-[0.15em] text-foreground">
            TEAM<span className="text-olive-400">X</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative px-3.5 py-2 font-mono text-xs uppercase tracking-widest transition-colors",
                pathname === link.href
                  ? "text-olive-300"
                  : "text-foreground/60 hover:text-foreground"
              )}
            >
              {link.label}
              {pathname === link.href && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute inset-x-3 -bottom-0.5 h-px bg-olive-400"
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-mono uppercase tracking-widest text-foreground/80 transition-colors hover:border-olive-400/40 hover:text-foreground">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  {user.callsign}
                  <ChevronDown className="h-3.5 w-3.5 opacity-60" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>{ROLE_LABELS[user.role as keyof typeof ROLE_LABELS]}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => router.push("/dashboard")}>
                  <LayoutDashboard className="mr-2 h-4 w-4" /> Dashboard
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push("/dashboard/settings")}>
                  <Settings className="mr-2 h-4 w-4" /> Réglages
                </DropdownMenuItem>
                {user.role === "admin" && (
                  <DropdownMenuItem onClick={() => router.push("/dashboard/admin")}>
                    <ShieldAlert className="mr-2 h-4 w-4" /> Administration
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem
                  onClick={() => {
                    signOut({ redirect: false }).then(() => router.push("/"));
                  }}
                >
                  <LogOut className="mr-2 h-4 w-4" /> Déconnexion
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/login">Connexion</Link>
              </Button>
              <Button variant="amber" size="sm" asChild>
                <Link href="/register">Rejoindre l&apos;unité</Link>
              </Button>
            </>
          )}
        </div>

        <button
          className="text-foreground lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="border-t border-white/10 bg-background/95 backdrop-blur-md lg:hidden"
        >
          <div className="flex flex-col gap-1 px-4 py-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="px-2 py-2.5 font-mono text-sm uppercase tracking-widest text-foreground/70 hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-3">
              {user ? (
                <>
                  <Link
                    href="/dashboard"
                    className="px-2 py-2 font-mono text-sm uppercase tracking-widest text-olive-300"
                    onClick={() => setOpen(false)}
                  >
                    Dashboard ({user.callsign})
                  </Link>
                  <Link
                    href="/dashboard/settings"
                    className="px-2 py-2 font-mono text-sm uppercase tracking-widest text-foreground/70"
                    onClick={() => setOpen(false)}
                  >
                    Réglages
                  </Link>
                  {user.role === "admin" && (
                    <Link
                      href="/dashboard/admin"
                      className="px-2 py-2 font-mono text-sm uppercase tracking-widest text-amber"
                      onClick={() => setOpen(false)}
                    >
                      Administration
                    </Link>
                  )}
                  <Button variant="outline" size="sm" onClick={() => { signOut({ redirect: false }).then(() => router.push("/")); setOpen(false); }}>
                    Déconnexion
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href="/login" onClick={() => setOpen(false)}>Connexion</Link>
                  </Button>
                  <Button variant="amber" size="sm" asChild>
                    <Link href="/register" onClick={() => setOpen(false)}>Rejoindre l&apos;unité</Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
