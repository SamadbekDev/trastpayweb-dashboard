import { NextResponse } from "next/server";
import { backendFetch } from "@/lib/backend-api";
import { requireSession } from "@/lib/session";

export async function POST(request: Request) {
  const session = await requireSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const res = await backendFetch("/api/media/upload", {
      method: "POST",
      body: formData,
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
