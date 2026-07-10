"use server";

import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { Specialty } from "@/lib/types";

type RegisterRole = "recrue" | "operateur";

export async function registerUser(data: {
  callsign: string;
  email: string;
  password: string;
  role: RegisterRole;
  specialty: Specialty;
  squad: string;
}): Promise<{ ok: true } | { ok: false; error: string }> {
  const email = data.email.trim().toLowerCase();
  const callsign = data.callsign.trim();

  if (!callsign || !email || data.password.length < 6) {
    return { ok: false, error: "Champs invalides. Le mot de passe doit contenir au moins 6 caractères." };
  }
  if (data.role !== "recrue" && data.role !== "operateur") {
    return { ok: false, error: "Rôle invalide." };
  }

  const existing = await prisma.user.findFirst({
    where: { OR: [{ email }, { callsign }] },
  });
  if (existing) {
    return { ok: false, error: "Un compte existe déjà avec cet email ou cet indicatif." };
  }

  const passwordHash = await bcrypt.hash(data.password, 10);

  await prisma.user.create({
    data: {
      callsign,
      email,
      passwordHash,
      role: data.role,
      specialty: data.specialty,
      squad: data.squad,
    },
  });

  return { ok: true };
}
