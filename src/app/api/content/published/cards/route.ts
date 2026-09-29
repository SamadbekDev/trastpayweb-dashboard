import { NextResponse } from "next/server";
import { backendFetch } from "@/shared/api";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const res = await backendFetch("/api/content/published/cards");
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
