import { getServerSession } from "next-auth";
import { authOptions } from "./auth";
import type { UserRole } from "@/modules/content/types";

export async function requireSession() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return null;
  }
  return session;
}

export async function requireRole(roles: UserRole[]) {
  const session = await requireSession();
  if (!session) return { session: null, ok: false as const };
  if (!roles.includes(session.user.role)) {
    return { session, ok: false as const };
  }
  return { session, ok: true as const };
}
