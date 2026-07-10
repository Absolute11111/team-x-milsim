import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { SettingsForm } from "@/components/settings/settings-form";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const session = await auth();
  if (!session?.user) return null;

  const [user, pendingRequest] = await Promise.all([
    prisma.user.findUnique({ where: { id: session.user.id } }),
    prisma.roleRequest.findFirst({
      where: { userId: session.user.id, status: "pending" },
      select: { requestedRole: true, message: true },
    }),
  ]);
  if (!user) return null;

  return <SettingsForm user={user} pendingRequest={pendingRequest} />;
}
