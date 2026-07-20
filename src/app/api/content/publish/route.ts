import { NextResponse } from "next/server";
import { getStatus, publishDraft } from "@/lib/content";
import { mergeSiteContentWithFallback } from "@/lib/contentMerge";
import { requireRole } from "@/lib/session";
import { mockContent } from "@/data/mock-content";

export async function POST() {
  try {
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

    const published = await publishDraft(
      session.user.email ?? session.user.name ?? "publisher"
    );
    const status = await getStatus();
    const merged = mergeSiteContentWithFallback(published.content, mockContent);
    return NextResponse.json({
      content: merged.content,
      meta: {
        updatedAt: published.updatedAt.toISOString(),
        updatedBy: published.updatedBy,
        ...status,
        usingMockFallback: merged.usedFallback,
      },
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      {
        error:
          "Не удалось опубликовать. Проверьте MongoDB и права пользователя.",
      },
      { status: 500 }
    );
  }
}
