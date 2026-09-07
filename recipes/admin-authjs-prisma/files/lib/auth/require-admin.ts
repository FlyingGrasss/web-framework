import "server-only";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export class AdminAccessError extends Error {
  constructor(readonly code: "UNAUTHENTICATED" | "FORBIDDEN") {
    super(code);
    this.name = "AdminAccessError";
  }
}

export async function requireAdmin() {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) throw new AdminAccessError("UNAUTHENTICATED");

  const admin = await prisma.adminAccount.findUnique({
    where: { userId },
    select: { userId: true, role: true, status: true },
  });

  if (!admin || admin.status !== "ACTIVE") {
    throw new AdminAccessError("FORBIDDEN");
  }

  return { userId: admin.userId, role: admin.role };
}
