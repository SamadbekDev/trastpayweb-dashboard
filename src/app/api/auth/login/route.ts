import { NextResponse } from "next/server";
import { getAuthLoginUrl } from "@/modules/auth";

export const dynamic = "force-dynamic";

/**
 * BFF proxy: browser → AUTH_LOGIN_PATH (/api/auth/login)
 * → NestJS login URL from env (API_URL + AUTH_LOGIN_PATH).
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const res = await fetch(getAuthLoginUrl(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: typeof body?.email === "string" ? body.email.trim() : "",
        password:
          typeof body?.password === "string" ? body.password.trim() : "",
      }),
    });

    const data = await res.json().catch(() => ({}));
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    console.error("[auth/login proxy]", error);
    return NextResponse.json(
      {
        error:
          "Не удалось подключиться к API. Запустите dashboard-api и проверьте AUTH_LOGIN_PATH / API_URL.",
      },
      { status: 503 }
    );
  }
}
