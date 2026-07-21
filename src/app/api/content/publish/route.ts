import { NextResponse } from "next/server";
import { backendFetch } from "@/lib/backend-api";
import { requireRole } from "@/lib/session";

export async function POST() {
  const { session, ok } = await requireRole(["publisher"]);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!ok) {
    return NextResponse.json(
      { error: "Только publisher может публиковать" },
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
