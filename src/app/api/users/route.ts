import { NextResponse } from "next/server";
import { requireRole } from "@/modules/auth";
import { backendFetch } from "@/shared/api";

export const dynamic = "force-dynamic";

async function requireSuperAdmin() {
  const { session, ok } = await requireRole(["super_admin"]);
  if (!session) {
    return {
      error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }
  if (!ok) {
    return {
      error: NextResponse.json(
        { error: "Только super_admin может управлять пользователями" },
        { status: 403 }
      ),
    };
  }
  return { session };
}

export async function GET() {
  const auth = await requireSuperAdmin();
  if ("error" in auth && auth.error) return auth.error;

  try {
    const res = await backendFetch("/api/users", {
      accessToken: auth.session!.accessToken,
    });
    const data = await res.json().catch(() => ({}));
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    console.error("[api/users GET]", error);
    return NextResponse.json(
      {
        error:
          "Не удалось подключиться к API. Запустите dashboard-api на порту 4000.",
      },
      { status: 503 }
    );
  }
}

export async function POST(request: Request) {
  const auth = await requireSuperAdmin();
  if ("error" in auth && auth.error) return auth.error;

  try {
    const body = await request.json();
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const password =
      typeof body?.password === "string" ? body.password.trim() : "";

    if (!email || !password) {
      return NextResponse.json(
        { error: "Укажите email и временный пароль" },
        { status: 400 }
      );
    }

    const res = await backendFetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
      accessToken: auth.session!.accessToken,
    });
    const data = await res.json().catch(() => ({}));
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    console.error("[api/users POST]", error);
    return NextResponse.json(
      {
        error:
          "Не удалось подключиться к API. Запустите dashboard-api на порту 4000.",
      },
      { status: 503 }
    );
  }
}
