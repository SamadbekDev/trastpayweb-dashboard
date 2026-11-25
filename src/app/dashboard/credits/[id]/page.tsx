"use client";

import Link from "next/link";
import { PageHeader } from "@/modules/shell/PageHeader";
import { useContentState, useDisplayL } from "@/modules/content";
import { createDefaultCredits } from "@/modules/content/defaultCredits";
import type { CreditsContent } from "@/modules/content/defaultCredits";
import { CreditDetailSection, EmptySectionsSkeleton } from "@/modules/sections";

export default function CreditDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const { loading, backendAvailable, content } = useContentState();
  const d = useDisplayL();
  const credits = (content?.credits ?? createDefaultCredits()) as CreditsContent;
  const product = credits.products.find((item) => item.id === params.id);

  if (loading || !backendAvailable || !content) {
    return <EmptySectionsSkeleton />;
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-6xl rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
        Кредит не найден.{" "}
        <Link href="/dashboard/credits" className="font-semibold underline">
          К списку кредитов
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-4">
      <PageHeader
        back={{ href: "/dashboard/credits", label: "Кредиты" }}
        title={d(product.title) || params.id}
        description="Страница кредита: всё, что видит клиент, открыв этот продукт."
        section="credits"
        sitePath={`/kredity/${encodeURIComponent(params.id)}`}
      />
      <CreditDetailSection productId={params.id} />
    </div>
  );
}
