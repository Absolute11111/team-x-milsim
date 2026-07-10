"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Ban, ShieldCheck, Check, X, Crown, MoreVertical, KeyRound, Copy } from "lucide-react";
import {
  updateMemberRole,
  setMemberBan,
  resetMemberPassword,
  reviewRoleRequest,
  reviewApplication,
} from "@/lib/actions/admin-actions";
import { ROLE_LABELS, Role, SPECIALTY_LABELS } from "@/lib/types";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { formatDate } from "@/lib/utils";

interface Member {
  id: string;
  callsign: string;
  email: string;
  role: Role;
  squad: string;
  specialty: string;
  banned: boolean;
  banReason: string | null;
  isSuperAdmin: boolean;
  createdAt: Date;
}

interface RoleRequestRow {
  id: string;
  requestedRole: Role;
  message: string | null;
  createdAt: Date;
  user: { callsign: string; email: string; role: Role };
}

interface ApplicationRow {
  id: string;
  callsign: string;
  age: number;
  experience: string;
  availability: string;
  hasMic: boolean;
  motivation: string;
  specialty: string;
  status: string;
  createdAt: Date;
}

const ASSIGNABLE_ROLES: Role[] = ["recrue", "operateur", "officier", "commandant", "admin"];

export function AdminPanel({
  members,
  roleRequests,
  applications,
  currentUserId,
  isSuperAdmin,
}: {
  members: Member[];
  roleRequests: RoleRequestRow[];
  applications: ApplicationRow[];
  currentUserId: string;
  isSuperAdmin: boolean;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [resetResult, setResetResult] = useState<{ callsign: string; password: string } | null>(null);

  function handleResetPassword(userId: string, callsign: string) {
    startTransition(async () => {
      try {
        const tempPassword = await resetMemberPassword(userId);
        setResetResult({ callsign, password: tempPassword });
        router.refresh();
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Action refusée.");
      }
    });
  }

  function handleRoleChange(userId: string, role: Role) {
    startTransition(async () => {
      try {
        await updateMemberRole(userId, role);
        toast.success("Rôle mis à jour");
        router.refresh();
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Action refusée.");
      }
    });
  }

  function handleBanToggle(userId: string, banned: boolean) {
    startTransition(async () => {
      try {
        await setMemberBan(userId, banned, banned ? "Banni depuis le panel admin" : undefined);
        toast.success(banned ? "Membre banni" : "Membre débanni");
        router.refresh();
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Action refusée.");
      }
    });
  }

  function handleRoleRequest(id: string, decision: "approved" | "rejected") {
    startTransition(async () => {
      try {
        await reviewRoleRequest(id, decision);
        toast.success(decision === "approved" ? "Demande approuvée" : "Demande rejetée");
        router.refresh();
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Action refusée.");
      }
    });
  }

  function handleApplication(id: string, decision: "approved" | "rejected") {
    startTransition(async () => {
      try {
        await reviewApplication(id, decision);
        toast.success(decision === "approved" ? "Candidature acceptée" : "Candidature rejetée");
        router.refresh();
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Action refusée.");
      }
    });
  }

  const pendingApplications = applications.filter((a) => a.status === "pending");

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-olive-400">Commandement</p>
        <h1 className="mt-1 font-display text-3xl font-bold uppercase tracking-wide">Administration</h1>
      </div>

      <Tabs defaultValue="members">
        <TabsList>
          <TabsTrigger value="members">Membres ({members.length})</TabsTrigger>
          <TabsTrigger value="requests">Demandes de rôle ({roleRequests.length})</TabsTrigger>
          <TabsTrigger value="applications">Candidatures ({pendingApplications.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="members">
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-left font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      <th className="px-4 py-3">Membre</th>
                      <th className="px-4 py-3">Rôle</th>
                      <th className="px-4 py-3">Escouade</th>
                      <th className="px-4 py-3">Spécialité</th>
                      <th className="px-4 py-3">Statut</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {members.map((m) => {
                      const isProtected = m.isSuperAdmin || (m.role === "admin" && !isSuperAdmin);
                      const isSelf = m.id === currentUserId;
                      return (
                        <tr key={m.id} className="border-b border-white/5 last:border-0">
                          <td className="px-4 py-3">
                            <p className="font-semibold text-foreground">{m.callsign}</p>
                            <p className="text-xs text-muted-foreground">{m.email}</p>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              {m.isSuperAdmin && (
                                <Crown className="h-3.5 w-3.5 text-amber" aria-label="Superadmin" />
                              )}
                              {isProtected || isSelf ? (
                                <Badge variant={m.role === "admin" ? "amber" : "default"}>
                                  {ROLE_LABELS[m.role]}
                                </Badge>
                              ) : (
                                <Select
                                  value={m.role}
                                  onValueChange={(v) => handleRoleChange(m.id, v as Role)}
                                  disabled={pending}
                                >
                                  <SelectTrigger className="h-8 w-36 text-xs">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {ASSIGNABLE_ROLES.filter((r) => r !== "admin" || isSuperAdmin).map((r) => (
                                      <SelectItem key={r} value={r}>{ROLE_LABELS[r]}</SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-3 text-foreground/80">{m.squad}</td>
                          <td className="px-4 py-3 text-foreground/80">
                            {SPECIALTY_LABELS[m.specialty as keyof typeof SPECIALTY_LABELS] ?? m.specialty}
                          </td>
                          <td className="px-4 py-3">
                            {m.banned ? (
                              <Badge variant="destructive">Banni</Badge>
                            ) : (
                              <Badge variant="success">Actif</Badge>
                            )}
                          </td>
                          <td className="px-4 py-3 text-right">
                            {isSelf ? (
                              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Vous</span>
                            ) : isProtected ? (
                              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Protégé</span>
                            ) : (
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button size="sm" variant="outline" disabled={pending}>
                                    <MoreVertical className="h-3.5 w-3.5" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem onClick={() => handleResetPassword(m.id, m.callsign)}>
                                    <KeyRound className="mr-2 h-4 w-4" /> Réinitialiser le mot de passe
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleBanToggle(m.id, !m.banned)}>
                                    {m.banned ? (
                                      <ShieldCheck className="mr-2 h-4 w-4" />
                                    ) : (
                                      <Ban className="mr-2 h-4 w-4" />
                                    )}
                                    {m.banned ? "Débannir" : "Bannir"}
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="requests">
          <div className="space-y-3">
            {roleRequests.length === 0 && (
              <p className="py-10 text-center font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Aucune demande en attente
              </p>
            )}
            {roleRequests.map((r) => (
              <Card key={r.id}>
                <CardContent className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-display text-sm font-semibold uppercase tracking-wide">
                      {r.user.callsign} <span className="text-muted-foreground">— demande</span> {ROLE_LABELS[r.requestedRole]}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Rôle actuel : {ROLE_LABELS[r.user.role]} · {formatDate(r.createdAt)}
                    </p>
                    {r.message && <p className="mt-2 text-sm text-foreground/80">{r.message}</p>}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="amber" disabled={pending} onClick={() => handleRoleRequest(r.id, "approved")}>
                      <Check className="h-3.5 w-3.5" /> Approuver
                    </Button>
                    <Button size="sm" variant="outline" disabled={pending} onClick={() => handleRoleRequest(r.id, "rejected")}>
                      <X className="h-3.5 w-3.5" /> Rejeter
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="applications">
          <div className="space-y-3">
            {applications.length === 0 && (
              <p className="py-10 text-center font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Aucune candidature reçue
              </p>
            )}
            {applications.map((a) => (
              <Card key={a.id}>
                <CardHeader className="flex flex-row items-start justify-between">
                  <div>
                    <CardTitle className="text-base">{a.callsign}</CardTitle>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {a.age} ans · {SPECIALTY_LABELS[a.specialty as keyof typeof SPECIALTY_LABELS] ?? a.specialty} ·{" "}
                      {a.hasMic ? "Micro OK" : "Sans micro"} · {formatDate(a.createdAt)}
                    </p>
                  </div>
                  <Badge variant={a.status === "pending" ? "muted" : a.status === "approved" ? "success" : "destructive"}>
                    {a.status === "pending" ? "En attente" : a.status === "approved" ? "Acceptée" : "Rejetée"}
                  </Badge>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <p><span className="text-muted-foreground">Disponibilités : </span>{a.availability || "—"}</p>
                  <p><span className="text-muted-foreground">Expérience : </span>{a.experience || "—"}</p>
                  <p><span className="text-muted-foreground">Motivation : </span>{a.motivation}</p>
                  {a.status === "pending" && (
                    <div className="flex gap-2 pt-2">
                      <Button size="sm" variant="amber" disabled={pending} onClick={() => handleApplication(a.id, "approved")}>
                        <Check className="h-3.5 w-3.5" /> Accepter
                      </Button>
                      <Button size="sm" variant="outline" disabled={pending} onClick={() => handleApplication(a.id, "rejected")}>
                        <X className="h-3.5 w-3.5" /> Rejeter
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <Dialog open={!!resetResult} onOpenChange={(open) => !open && setResetResult(null)}>
        <DialogContent>
          {resetResult && (
            <>
              <DialogHeader>
                <DialogTitle>Mot de passe réinitialisé</DialogTitle>
                <DialogDescription>
                  Communiquez ce mot de passe temporaire à {resetResult.callsign} par un canal sûr
                  (Discord, en direct...). Il ne sera plus affiché ensuite.
                </DialogDescription>
              </DialogHeader>
              <div className="flex items-center justify-between gap-3 border border-olive-400/30 bg-black/40 px-4 py-3">
                <code className="font-mono text-lg tracking-wider text-olive-300">{resetResult.password}</code>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    navigator.clipboard.writeText(resetResult.password);
                    toast.success("Copié dans le presse-papier");
                  }}
                >
                  <Copy className="h-3.5 w-3.5" /> Copier
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
