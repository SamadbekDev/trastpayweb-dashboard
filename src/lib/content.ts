import { mockContent, staticHeaderContent } from "@/data/mock-content";
import { getDb } from "@/lib/mongodb";
import type { ContentKind, SiteContent } from "@/types/content";
import { siteContentSchema } from "@/types/content";

export interface ContentDocument {
  kind: ContentKind;
  updatedAt: Date;
  updatedBy: string;
  content: SiteContent;
}

const COLLECTION = "site_content";

export async function ensureSeeded(): Promise<void> {
  const db = await getDb();
  const col = db.collection<ContentDocument>(COLLECTION);
  const count = await col.countDocuments();
  if (count > 0) return;

  const now = new Date();
  await col.insertMany([
    {
      kind: "draft",
      updatedAt: now,
      updatedBy: "system",
      content: mockContent,
    },
    {
      kind: "published",
      updatedAt: now,
      updatedBy: "system",
      content: mockContent,
    },
  ]);
}

export async function getContent(kind: ContentKind): Promise<ContentDocument> {
  await ensureSeeded();
  const db = await getDb();
  const doc = await db.collection<ContentDocument>(COLLECTION).findOne({ kind });
  if (!doc) {
    throw new Error(`Content kind "${kind}" not found`);
  }
  return doc;
}

export async function saveDraft(
  content: SiteContent,
  updatedBy: string
): Promise<ContentDocument> {
  await ensureSeeded();
  const parsed = siteContentSchema.parse({
    ...content,
    header: staticHeaderContent,
  });
  const db = await getDb();
  const now = new Date();
  await db.collection<ContentDocument>(COLLECTION).updateOne(
    { kind: "draft" },
    {
      $set: {
        content: parsed,
        updatedAt: now,
        updatedBy,
      },
    },
    { upsert: true }
  );
  return getContent("draft");
}

export async function publishDraft(updatedBy: string): Promise<ContentDocument> {
  await ensureSeeded();
  const draft = await getContent("draft");
  const db = await getDb();
  const now = new Date();
  await db.collection<ContentDocument>(COLLECTION).updateOne(
    { kind: "published" },
    {
      $set: {
        content: draft.content,
        updatedAt: now,
        updatedBy,
      },
    },
    { upsert: true }
  );
  return getContent("published");
}

export async function getStatus() {
  await ensureSeeded();
  const draft = await getContent("draft");
  const published = await getContent("published");
  const isDraftAhead =
    draft.updatedAt.getTime() > published.updatedAt.getTime();
  return {
    draftUpdatedAt: draft.updatedAt.toISOString(),
    draftUpdatedBy: draft.updatedBy,
    publishedUpdatedAt: published.updatedAt.toISOString(),
    publishedUpdatedBy: published.updatedBy,
    hasUnpublishedChanges: isDraftAhead,
  };
}
