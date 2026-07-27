import { NextResponse } from "next/server";
import { getApiUrl } from "@/shared/api";

export const dynamic = "force-dynamic";

/**
 * Proxy password change using the Bearer token from the login response
 * (before NextAuth session is created when mustChangePassword is true).
 */
export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const newPassword =
      typeof body?.newPassword === "string" ? body.newPassword.trim() : "";

    if (!newPassword) {
      return NextResponse.json(
        { error: "Укажите новый пароль" },
        { status: 400 }
      );
    }

    const res = await fetch(`${getApiUrl()}/api/auth/change-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: authHeader,
      },
      body: JSON.stringify({ newPassword }),
    });

    const data = await res.json().catch(() => ({}));
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    console.error("[auth/change-password proxy]", error);
    return NextResponse.json(
      {
        error:
          "Не удалось подключиться к API. Запустите dashboard-api на порту 4000.",
      },
      { status: 503 }
    );
  }
}
