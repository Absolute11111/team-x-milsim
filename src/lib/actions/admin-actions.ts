"use server";

import { revalidatePath } from "next/cache";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { MemberStatus, Role, Specialty } from "@/lib/types";

function generateTempPassword() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
  let out = "";
  for (let i = 0; i < 12; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

async function requireAdmin() {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    throw new Error("Accès administrateur requis.");
  }
  return session;
}

export async function updateMemberRole(userId: string, newRole: Role) {
  const session = await requireAdmin();
  const target = await prisma.user.findUnique({ where: { id: userId } });
  if (!target) throw new Error("Membre introuvable.");
  if (target.isSuperAdmin) throw new Error("Impossible de modifier le superadministrateur.");
  if ((newRole === "admin" || target.role === "admin") && !session.user.isSuperAdmin) {
    throw new Error("Seul le superadministrateur peut attribuer ou retirer le rôle administrateur.");
  }
  await prisma.user.update({ where: { id: userId }, data: { role: newRole } });
  revalidatePath("/dashboard/admin");
}

export async function updateMemberProfile(
  userId: string,
  data: { squad?: string; specialty?: Specialty; status?: MemberStatus }
) {
  const session = await requireAdmin();
  const target = await prisma.user.findUnique({ where: { id: userId } });
  if (!target) throw new Error("Membre introuvable.");
  if (target.isSuperAdmin && !session.user.isSuperAdmin) {
    throw new Error("Action non autorisée.");
  }
  await prisma.user.update({ where: { id: userId }, data });
  revalidatePath("/dashboard/admin");
}

export async function setMemberBan(userId: string, banned: boolean, reason?: string) {
  const session = await requireAdmin();
  const target = await prisma.user.findUnique({ where: { id: userId } });
  if (!target) throw new Error("Membre introuvable.");
  if (target.id === session.user.id) throw new Error("Vous ne pouvez pas vous bannir vous-même.");
  if (target.isSuperAdmin) throw new Error("Impossible de bannir le superadministrateur.");
  if (target.role === "admin" && !session.user.isSuperAdmin) {
    throw new Error("Seul le superadministrateur peut bannir un autre administrateur.");
  }
  await prisma.user.update({
    where: { id: userId },
    data: {
      banned,
      bannedAt: banned ? new Date() : null,
      banReason: banned ? reason ?? null : null,
    },
  });
  revalidatePath("/dashboard/admin");
}

export async function resetMemberPassword(userId: string): Promise<string> {
  const session = await requireAdmin();
  const target = await prisma.user.findUnique({ where: { id: userId } });
  if (!target) throw new Error("Membre introuvable.");
  if (target.isSuperAdmin) {
    throw new Error("Le mot de passe du superadministrateur ne peut pas être réinitialisé depuis ce panel.");
  }
  if (target.role === "admin" && !session.user.isSuperAdmin) {
    throw new Error("Seul le superadministrateur peut réinitialiser le mot de passe d'un autre administrateur.");
  }

  const tempPassword = generateTempPassword();
  const passwordHash = await bcrypt.hash(tempPassword, 10);
  await prisma.user.update({ where: { id: userId }, data: { passwordHash } });

  revalidatePath("/dashboard/admin");
  return tempPassword;
}

export async function reviewRoleRequest(requestId: string, decision: "approved" | "rejected") {
  const session = await requireAdmin();
  const request = await prisma.roleRequest.findUnique({ where: { id: requestId } });
  if (!request) throw new Error("Demande introuvable.");
  if (request.status !== "pending") throw new Error("Cette demande a déjà été traitée.");

  await prisma.roleRequest.update({
    where: { id: requestId },
    data: { status: decision, reviewedAt: new Date(), reviewedById: session.user.id },
  });

  if (decision === "approved") {
    await prisma.user.update({
      where: { id: request.userId },
      data: { role: request.requestedRole },
    });
  }

  revalidatePath("/dashboard/admin");
  revalidatePath("/dashboard/settings");
}

export async function reviewApplication(applicationId: string, decision: "approved" | "rejected") {
  const session = await requireAdmin();
  await prisma.recruitmentApplication.update({
    where: { id: applicationId },
    data: { status: decision, reviewedAt: new Date(), reviewedById: session.user.id },
  });
  revalidatePath("/dashboard/admin");
}
