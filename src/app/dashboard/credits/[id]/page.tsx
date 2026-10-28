"use client";

import Link from "next/link";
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
      <div className="mx-auto max-w-6xl rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
        Кредит не найден.{" "}
        <Link href="/dashboard/credits" className="font-semibold underline">
          К списку кредитов
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-4">
      <div>
        <Link
          href="/dashboard/credits"
          className="text-xs font-semibold uppercase tracking-wide text-brand-blue"
        >
          ← Кредиты
        </Link>
        <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
          Страница кредита
        </p>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          {d(product.title) || params.id}
        </h2>
      </div>
      <CreditDetailSection productId={params.id} />
    </div>
  );
}
