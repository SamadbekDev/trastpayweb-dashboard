import { NextResponse } from "next/server";
import { requireRole } from "@/modules/auth";
import { backendFetch } from "@/shared/api";

export async function POST() {
  const { session, ok } = await requireRole(["super_admin"]);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!ok) {
    return NextResponse.json(
      { error: "Только super_admin может публиковать" },
      { status: 403 }
    );
  }

  try {
    const res = await backendFetch("/api/content/publish", {
      method: "POST",
      accessToken: session.accessToken,
    });
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Не удалось подключиться к API. Запустите dashboard-api на порту 4000." },
      { status: 503 }
    );
  }
}
