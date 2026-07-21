import { NextResponse } from "next/server";
import { backendFetch } from "@/lib/backend-api";
import { requireSession } from "@/lib/session";

export async function GET() {
  const session = await requireSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const res = await backendFetch("/api/content/draft", {
      accessToken: session.accessToken,
    });
    const data = await res.json();
    if (!res.ok) {
      return NextResponse.json(data, { status: res.status });
    }

    const { meta } = data as {
      meta?: {
        draftUpdatedAt?: string;
        draftUpdatedBy?: string;
        publishedUpdatedAt?: string;
        publishedUpdatedBy?: string;
        hasUnpublishedChanges?: boolean;
      };
    };

    return NextResponse.json({
      draftUpdatedAt: meta?.draftUpdatedAt,
      draftUpdatedBy: meta?.draftUpdatedBy,
      publishedUpdatedAt: meta?.publishedUpdatedAt,
      publishedUpdatedBy: meta?.publishedUpdatedBy,
      hasUnpublishedChanges: meta?.hasUnpublishedChanges ?? false,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Не удалось подключиться к API. Запустите dashboard-api на порту 4000." },
      { status: 503 }
    );
  }
}
