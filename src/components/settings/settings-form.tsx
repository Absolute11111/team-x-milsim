"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Save, KeyRound, ShieldQuestion } from "lucide-react";
import { updateProfile, requestRole, changePassword } from "@/lib/actions/settings-actions";
import {
  ROLE_LABELS,
  Role,
  SPECIALTY_LABELS,
  Specialty,
} from "@/lib/types";
import { SQUADS } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

interface Props {
  user: {
    callsign: string;
    email: string;
    role: Role;
    squad: string;
    specialty: Specialty;
    bio: string | null;
    isSuperAdmin: boolean;
  };
  pendingRequest: { requestedRole: Role; message: string | null } | null;
}

const REQUESTABLE_ROLES: { value: "officier" | "commandant"; label: string }[] = [
  { value: "officier", label: "Officier" },
  { value: "commandant", label: "Commandant" },
];

export function SettingsForm({ user, pendingRequest }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const [squad, setSquad] = useState(user.squad);
  const [specialty, setSpecialty] = useState<Specialty>(user.specialty);
  const [bio, setBio] = useState(user.bio ?? "");

  const [requestedRole, setRequestedRole] = useState<"officier" | "commandant">("officier");
  const [requestMessage, setRequestMessage] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  function handleProfileSave(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      try {
        await updateProfile({ squad, specialty, bio });
        toast.success("Profil mis à jour");
        router.refresh();
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Erreur lors de la mise à jour.");
      }
    });
  }

  function handleRoleRequest(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      try {
        await requestRole(requestedRole, requestMessage);
        toast.success("Demande envoyée au commandement");
        setRequestMessage("");
        router.refresh();
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Erreur lors de l'envoi.");
      }
    });
  }

  function handlePasswordChange(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      try {
        await changePassword(currentPassword, newPassword);
        toast.success("Mot de passe mis à jour");
        setCurrentPassword("");
        setNewPassword("");
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Erreur lors du changement.");
      }
    });
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-olive-400">Terminal opérateur</p>
        <h1 className="mt-1 font-display text-3xl font-bold uppercase tracking-wide">Réglages du compte</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Identité</CardTitle>
          <CardDescription>Indicatif, email et rôle actuel — non modifiables ici.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Indicatif</p>
            <p className="mt-1 font-semibold">{user.callsign}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Email</p>
            <p className="mt-1 font-semibold">{user.email}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Rôle</p>
            <Badge variant="default" className="mt-1">
              {ROLE_LABELS[user.role]} {user.isSuperAdmin && "(Superadmin)"}
            </Badge>
          </div>
        </CardContent>
      </Card>

      <Card>
        <form onSubmit={handleProfileSave}>
          <CardHeader>
            <CardTitle className="text-base">Profil opérationnel</CardTitle>
            <CardDescription>Ces informations sont visibles sur la page Effectifs.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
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
              <div className="space-y-2">
                <Label>Spécialité</Label>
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
            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea id="bio" rows={3} value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Quelques mots sur votre parcours..." />
            </div>
            <Button type="submit" variant="amber" disabled={pending}>
              <Save className="h-4 w-4" /> Enregistrer
            </Button>
          </CardContent>
        </form>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <ShieldQuestion className="h-4 w-4 text-olive-400" /> Demande de rôle
          </CardTitle>
          <CardDescription>
            Les rôles Officier et Commandant nécessitent une validation du commandement.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {pendingRequest ? (
            <div className="border border-amber/30 bg-amber/5 p-4">
              <p className="font-mono text-xs uppercase tracking-widest text-amber">
                Demande en attente : {ROLE_LABELS[pendingRequest.requestedRole]}
              </p>
              {pendingRequest.message && (
                <p className="mt-2 text-sm text-muted-foreground">{pendingRequest.message}</p>
              )}
            </div>
          ) : (
            <form onSubmit={handleRoleRequest} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Rôle demandé</Label>
                  <Select value={requestedRole} onValueChange={(v) => setRequestedRole(v as "officier" | "commandant")}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {REQUESTABLE_ROLES.map((r) => (
                        <SelectItem key={r.value} value={r.value}>{r.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="request-message">Motivation</Label>
                <Textarea
                  id="request-message"
                  rows={3}
                  value={requestMessage}
                  onChange={(e) => setRequestMessage(e.target.value)}
                  placeholder="Expliquez pourquoi vous demandez ce rôle..."
                />
              </div>
              <Button type="submit" variant="outline" disabled={pending}>
                Envoyer la demande
              </Button>
            </form>
          )}
        </CardContent>
      </Card>

      <Card>
        <form onSubmit={handlePasswordChange}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <KeyRound className="h-4 w-4 text-olive-400" /> Mot de passe
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="current-password">Mot de passe actuel</Label>
                <Input
                  id="current-password"
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-password">Nouveau mot de passe</Label>
                <Input
                  id="new-password"
                  type="password"
                  minLength={6}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            <Button type="submit" variant="outline" disabled={pending}>
              Changer le mot de passe
            </Button>
          </CardContent>
        </form>
      </Card>
      <Separator />
    </div>
  );
}
