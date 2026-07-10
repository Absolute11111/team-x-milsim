import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { AdminPanel } from "@/components/admin/admin-panel";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") return null;

  const [members, roleRequests, applications] = await Promise.all([
    prisma.user.findMany({ orderBy: { createdAt: "asc" } }),
    prisma.roleRequest.findMany({
      where: { status: "pending" },
      include: { user: { select: { callsign: true, email: true, role: true } } },
      orderBy: { createdAt: "asc" },
    }),
    prisma.recruitmentApplication.findMany({ orderBy: { createdAt: "desc" } }),
  ]);

  return (
    <AdminPanel
      members={members}
      roleRequests={roleRequests}
      applications={applications}
      currentUserId={session.user.id}
      isSuperAdmin={session.user.isSuperAdmin}
    />
  );
}
