"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { CoverArt, Difficulty, MissionStatus } from "@/lib/types";

async function requireAdmin() {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    throw new Error("Accès administrateur requis.");
  }
  return session;
}

export async function confirmAttendance(missionId: string, slug: string) {
  const session = await auth();
  if (!session?.user) throw new Error("Non authentifié.");

  await prisma.missionConfirmation.upsert({
    where: { userId_missionId: { userId: session.user.id, missionId } },
    update: {},
    create: { userId: session.user.id, missionId },
  });

  revalidatePath(`/missions/${slug}`);
}

function slugify(name: string) {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export interface CreateMissionInput {
  name: string;
  dateTime: string;
  zone: string;
  mainObjective: string;
  secondaryObjectives: string[];
  squadsAssigned: string[];
  engagementRules: string[];
  recommendedGear: string[];
  difficulty: Difficulty;
  status: MissionStatus;
  coverArt: CoverArt;
  summary: string;
  context: string;
  commandBriefing: string;
  totalSlots: number;
}

export async function createMission(input: CreateMissionInput) {
  await requireAdmin();
  if (!input.name.trim()) throw new Error("Le nom de l'opération est requis.");
  if (!input.dateTime) throw new Error("La date et l'heure sont requises.");

  const base = slugify(input.name) || "operation";
  let slug = base;
  let suffix = 1;
  while (await prisma.mission.findUnique({ where: { slug } })) {
    suffix += 1;
    slug = `${base}-${suffix}`;
  }

  await prisma.mission.create({
    data: {
      ...input,
      slug,
      dateTime: new Date(input.dateTime),
      roles: [],
      timeline: [],
      documents: [],
    },
  });

  revalidatePath("/missions");
  revalidatePath("/");
  return slug;
}

export async function setMissionStatus(missionId: string, status: MissionStatus) {
  await requireAdmin();
  await prisma.mission.update({ where: { id: missionId }, data: { status } });
  revalidatePath("/missions");
}

export async function deleteMission(missionId: string) {
  await requireAdmin();
  await prisma.mission.delete({ where: { id: missionId } });
  revalidatePath("/missions");
}
