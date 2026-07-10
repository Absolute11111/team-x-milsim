"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { Specialty } from "@/lib/types";

export async function submitApplication(data: {
  callsign: string;
  age: number;
  experience: string;
  availability: string;
  hasMic: boolean;
  motivation: string;
  specialty: Specialty;
}) {
  if (!data.callsign.trim() || !data.motivation.trim()) {
    throw new Error("Merci de compléter le pseudo et la motivation.");
  }

  await prisma.recruitmentApplication.create({ data });
  revalidatePath("/dashboard/admin");
}
