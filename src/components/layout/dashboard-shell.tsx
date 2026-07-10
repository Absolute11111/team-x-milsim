"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import {
  LayoutDashboard,
  ScrollText,
  Swords,
  Users,
  CalendarDays,
  UserPlus,
  LogOut,
  Shield,
  Bell,
  Settings,
  ShieldAlert,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ROLE_LABELS } from "@/lib/types";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const NAV = [
  { href: "/dashboard", label: "Vue d'ensemble", icon: LayoutDashboard },
  { href: "/missions", label: "Ordres de mission", icon: ScrollText },
  { href: "/scenarios", label: "Scénarios", icon: Swords },
  { href: "/roster", label: "Effectifs", icon: Users },
  { href: "/calendar", label: "Calendrier", icon: CalendarDays },
  { href: "/recruitment", label: "Recrutement", icon: UserPlus },
  { href: "/dashboard/settings", label: "Réglages", icon: Settings },
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();
  const user = session?.user;

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Vérification des accréditations...
        </p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-white/10 bg-[#0a0b07] lg:flex">
        <Link href="/" className="flex items-center gap-2.5 border-b border-white/10 px-6 py-5">
          <span className="flex h-8 w-8 items-center justify-center border border-olive-400/50 bg-olive-500/10 text-olive-300">
            <Shield className="h-4 w-4" />
          </span>
          <span className="font-display text-lg font-bold tracking-[0.15em]">
            TEAM<span className="text-olive-400">X</span>
          </span>
        </Link>

        <nav className="flex-1 space-y-1 px-3 py-6">
          {NAV.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-sm px-3 py-2.5 font-mono text-xs uppercase tracking-widest transition-colors",
                  active
                    ? "bg-olive-500/15 text-olive-300 shadow-[inset_0_0_0_1px_rgba(143,154,86,0.35)]"
                    : "text-foreground/60 hover:bg-white/[0.04] hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
          {user.role === "admin" && (
            <Link
              href="/dashboard/admin"
              className={cn(
                "flex items-center gap-3 rounded-sm px-3 py-2.5 font-mono text-xs uppercase tracking-widest transition-colors",
                pathname === "/dashboard/admin"
                  ? "bg-amber/15 text-amber shadow-[inset_0_0_0_1px_rgba(224,164,88,0.35)]"
                  : "text-amber/70 hover:bg-amber/10 hover:text-amber"
              )}
            >
              <ShieldAlert className="h-4 w-4" />
              Administration
            </Link>
          )}
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-3 rounded-sm bg-white/[0.03] p-3">
            <Avatar>
              <AvatarFallback>{user.callsign.slice(0, 2)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{user.callsign}</p>
              <p className="truncate text-[11px] uppercase tracking-widest text-olive-400">
                {ROLE_LABELS[user.role as keyof typeof ROLE_LABELS]}
              </p>
            </div>
            <button
              onClick={() => {
                signOut({ redirect: false }).then(() => router.push("/"));
              }}
              aria-label="Déconnexion"
              className="text-foreground/40 transition-colors hover:text-red-400"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      <div className="flex flex-1 flex-col lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/10 bg-background/80 px-4 backdrop-blur-md sm:px-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
              Terminal sécurisé / {ROLE_LABELS[user.role as keyof typeof ROLE_LABELS]}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative text-foreground/60 hover:text-foreground">
              <Bell className="h-5 w-5" />
              <span className="absolute -right-1 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-amber text-[9px] font-bold text-black">
                3
              </span>
            </button>
            <Avatar className="h-8 w-8 lg:hidden">
              <AvatarFallback>{user.callsign.slice(0, 2)}</AvatarFallback>
            </Avatar>
          </div>
        </header>
        <main className="flex-1 px-4 py-8 sm:px-8">{children}</main>
      </div>
    </div>
  );
}
