"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import {
  CoverArt,
  Difficulty,
  ScenarioStatus,
  ScenarioType,
} from "@/lib/types";

async function requireAdmin() {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    throw new Error("Seuls les administrateurs peuvent gérer les scénarios.");
  }
  return session;
}

export interface CreateScenarioInput {
  name: string;
  type: ScenarioType;
  map: string;
  recommendedPlayers: string;
  estimatedDuration: string;
  difficulty: Difficulty;
  context: string;
  mainObjectives: string[];
  secondaryObjectives: string[];
  factions: string[];
  specialRules: string;
  recommendedGear: string;
  commandNotes: string;
  coverArt: CoverArt;
}

export async function createScenario(input: CreateScenarioInput) {
  const session = await requireAdmin();
  if (!input.name.trim()) throw new Error("Le nom du scénario est requis.");

  await prisma.scenario.create({
    data: {
      ...input,
      status: "brouillon",
      createdById: session.user.id,
      createdByCallsign: session.user.callsign,
    },
  });

  revalidatePath("/scenarios");
}

export async function duplicateScenario(id: string) {
  const session = await requireAdmin();

  const original = await prisma.scenario.findUnique({ where: { id } });
  if (!original) throw new Error("Scénario introuvable.");

  await prisma.scenario.create({
    data: {
      name: `${original.name} (copie)`,
      type: original.type,
      map: original.map,
      recommendedPlayers: original.recommendedPlayers,
      estimatedDuration: original.estimatedDuration,
      difficulty: original.difficulty,
      context: original.context,
      mainObjectives: original.mainObjectives,
      secondaryObjectives: original.secondaryObjectives,
      factions: original.factions,
      specialRules: original.specialRules,
      recommendedGear: original.recommendedGear,
      commandNotes: original.commandNotes,
      coverArt: original.coverArt,
      status: "brouillon",
      createdById: session.user.id,
      createdByCallsign: session.user.callsign,
    },
  });

  revalidatePath("/scenarios");
}

export async function setScenarioStatus(id: string, status: ScenarioStatus) {
  await requireAdmin();

  await prisma.scenario.update({ where: { id }, data: { status } });
  revalidatePath("/scenarios");
}
