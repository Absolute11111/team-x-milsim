"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { EventType } from "@/lib/types";

async function requireAdmin() {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    throw new Error("Accès administrateur requis.");
  }
  return session;
}

export interface CreateEventInput {
  title: string;
  type: EventType;
  date: string;
  time: string;
  description: string;
}

export async function createEvent(input: CreateEventInput) {
  await requireAdmin();
  if (!input.title.trim()) throw new Error("Le titre est requis.");
  if (!input.date) throw new Error("La date est requise.");

  await prisma.operationalEvent.create({
    data: {
      title: input.title,
      type: input.type,
      date: new Date(input.date),
      time: input.time,
      description: input.description,
    },
  });

  revalidatePath("/calendar");
}

export async function deleteEvent(id: string) {
  await requireAdmin();
  await prisma.operationalEvent.delete({ where: { id } });
  revalidatePath("/calendar");
}
