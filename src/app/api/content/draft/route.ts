import { NextResponse } from "next/server";
import { getContent, getStatus, saveDraft } from "@/lib/content";
import { mergeSiteContentWithFallback } from "@/lib/contentMerge";
import { requireSession } from "@/lib/session";
import { siteContentSchema } from "@/types/content";
import { mockContent } from "@/data/mock-content";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await requireSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
      const draft = await getContent("draft");
      const status = await getStatus();
      const merged = mergeSiteContentWithFallback(draft.content, mockContent);
      return NextResponse.json({
        content: merged.content,
        meta: {
          updatedAt: draft.updatedAt.toISOString(),
          updatedBy: draft.updatedBy,
          ...status,
          usingMockFallback: merged.usedFallback,
        },
      });
    } catch (dbError) {
      // Fallback to mock when MongoDB is unavailable
      console.warn("MongoDB unavailable, returning mock content:", dbError);
      return NextResponse.json({
        content: mockContent,
        meta: {
          updatedAt: new Date().toISOString(),
          updatedBy: "mock",
          draftUpdatedAt: new Date().toISOString(),
          draftUpdatedBy: "mock",
          publishedUpdatedAt: new Date().toISOString(),
          publishedUpdatedBy: "mock",
          hasUnpublishedChanges: false,
          usingMockFallback: true,
        },
      });
    }
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to load draft" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const session = await requireSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = siteContentSchema.safeParse(body.content ?? body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    try {
      const mergedInput = mergeSiteContentWithFallback(parsed.data, mockContent);
      const draft = await saveDraft(
        mergedInput.content,
        session.user.email ?? session.user.name ?? "unknown"
      );
      const status = await getStatus();
      const merged = mergeSiteContentWithFallback(draft.content, mockContent);
      return NextResponse.json({
        content: merged.content,
        meta: {
          updatedAt: draft.updatedAt.toISOString(),
          updatedBy: draft.updatedBy,
          ...status,
          usingMockFallback: merged.usedFallback,
        },
      });
    } catch (dbError) {
      console.warn("MongoDB unavailable on save:", dbError);
      return NextResponse.json(
        {
          error:
            "Не удалось сохранить в MongoDB. Проверьте MONGODB_URI и что MongoDB запущена.",
          content: parsed.data,
        },
        { status: 503 }
      );
    }
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to save draft" },
      { status: 500 }
    );
  }
}
