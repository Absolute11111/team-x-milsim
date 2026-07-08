"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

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
