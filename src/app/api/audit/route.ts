import { NextRequest, NextResponse } from "next/server";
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
        { error: "Только super_admin может просматривать аудит" },
        { status: 403 }
      ),
    };
  }
  return { session };
}

export async function GET(request: NextRequest) {
  const auth = await requireSuperAdmin();
  if ("error" in auth && auth.error) return auth.error;

  try {
    const qs = request.nextUrl.searchParams.toString();
    const path = qs ? `/api/audit?${qs}` : "/api/audit";
    const res = await backendFetch(path, {
      accessToken: auth.session!.accessToken,
    });
    const data = await res.json().catch(() => ({}));
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    console.error("[api/audit GET]", error);
    return NextResponse.json(
      {
        error:
          "Не удалось подключиться к API. Запустите dashboard-api на порту 4000.",
      },
      { status: 503 }
    );
  }
}
