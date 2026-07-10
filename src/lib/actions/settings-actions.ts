"use server";

import { revalidatePath } from "next/cache";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { Specialty } from "@/lib/types";

async function requireUser() {
  const session = await auth();
  if (!session?.user) throw new Error("Non authentifié.");
  return session;
}

export async function updateProfile(data: { squad: string; specialty: Specialty; bio: string }) {
  const session = await requireUser();
  await prisma.user.update({
    where: { id: session.user.id },
    data: {
      squad: data.squad,
      specialty: data.specialty,
      bio: data.bio || null,
    },
  });
  revalidatePath("/dashboard/settings");
  revalidatePath("/roster");
}

export async function requestRole(requestedRole: "officier" | "commandant", message: string) {
  const session = await requireUser();

  const existingPending = await prisma.roleRequest.findFirst({
    where: { userId: session.user.id, status: "pending" },
  });
  if (existingPending) {
    throw new Error("Vous avez déjà une demande de rôle en attente.");
  }

  await prisma.roleRequest.create({
    data: {
      userId: session.user.id,
      requestedRole,
      message: message || null,
    },
  });

  revalidatePath("/dashboard/settings");
  revalidatePath("/dashboard/admin");
}

export async function changePassword(currentPassword: string, newPassword: string) {
  const session = await requireUser();
  if (newPassword.length < 6) {
    throw new Error("Le nouveau mot de passe doit contenir au moins 6 caractères.");
  }

  const account = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!account) throw new Error("Compte introuvable.");

  const valid = await bcrypt.compare(currentPassword, account.passwordHash);
  if (!valid) throw new Error("Mot de passe actuel incorrect.");

  const passwordHash = await bcrypt.hash(newPassword, 10);
  await prisma.user.update({ where: { id: session.user.id }, data: { passwordHash } });
}
