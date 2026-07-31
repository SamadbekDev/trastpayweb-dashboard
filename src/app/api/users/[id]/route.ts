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

export async function DELETE(
  _request: Request,
  context: { params: { id: string } }
) {
  const auth = await requireSuperAdmin();
  if ("error" in auth && auth.error) return auth.error;

  const { id } = context.params;
  if (!id?.trim()) {
    return NextResponse.json({ error: "Не указан id пользователя" }, { status: 400 });
  }

  try {
    const res = await backendFetch(`/api/users/${encodeURIComponent(id)}`, {
      method: "DELETE",
      accessToken: auth.session!.accessToken,
    });
    const data = await res.json().catch(() => ({}));
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    console.error("[api/users/:id DELETE]", error);
    return NextResponse.json(
      {
        error:
          "Не удалось подключиться к API. Запустите dashboard-api на порту 4000.",
      },
      { status: 503 }
    );
  }
}
