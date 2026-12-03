import { NextResponse } from "next/server";
import { requireRole } from "@/modules/auth";

/** Both roles read the CVs sent from the site. */
export async function requireEditor() {
  const { session, ok } = await requireRole(["admin", "super_admin"]);
  if (!session) {
    return {
      error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }
  if (!ok) {
    return {
      error: NextResponse.json({ error: "Нет доступа" }, { status: 403 }),
    };
  }
  return { session };
}

export const apiUnavailable = (where: string, error: unknown) => {
  console.error(`[${where}]`, error);
  return NextResponse.json(
    {
      error:
        "Не удалось подключиться к API. Запустите dashboard-api на порту 4000.",
    },
    { status: 503 }
  );
};
