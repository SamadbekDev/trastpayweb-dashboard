"use client";

import Link from "next/link";
import { useContentState, useDisplayL } from "@/modules/content";
import { createDefaultCards } from "@/modules/content/defaultCards";
import type { CardProduct } from "@/modules/content";
import { CardDetailSection, EmptySectionsSkeleton } from "@/modules/sections";

export default function CardDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const { loading, backendAvailable, content } = useContentState();
  const d = useDisplayL();
  const cards = (content?.cards ?? createDefaultCards()) as {
    products: CardProduct[];
  };
  const product = cards.products.find((item) => item.id === params.id);

  if (loading || !backendAvailable || !content) {
    return <EmptySectionsSkeleton />;
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-6xl rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
        Карта не найдена.{" "}
        <Link href="/dashboard/cards" className="font-semibold underline">
          К списку карт
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-4">
      <div>
        <Link
          href="/dashboard/cards"
          className="text-xs font-semibold uppercase tracking-wide text-brand-blue"
        >
          ← Карты
        </Link>
        <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
          Страница карты
        </p>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          {d(product.title) || params.id}
        </h2>
      </div>
      <CardDetailSection productId={params.id} />
    </div>
  );
}
