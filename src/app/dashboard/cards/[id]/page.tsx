"use client";

import Link from "next/link";
import { PageHeader } from "@/modules/shell/PageHeader";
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
      <div className="mx-auto max-w-6xl rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
        Карта не найдена.{" "}
        <Link href="/dashboard/cards" className="font-semibold underline">
          К списку карт
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-4">
      <PageHeader
        back={{ href: "/dashboard/cards", label: "Карты" }}
        title={d(product.title) || params.id}
        description="Страница карты: всё, что видит клиент, открыв этот продукт."
        section="cards"
        sitePath={`/karty/${encodeURIComponent(params.id)}`}
      />
      <CardDetailSection productId={params.id} />
    </div>
  );
}
