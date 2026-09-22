"use client";

import Link from "next/link";
import { useContentState, useDisplayL } from "@/modules/content";
import {
  DepositDetailSection,
  EmptySectionsSkeleton,
} from "@/modules/sections";

export default function DepositDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const { loading, backendAvailable, content } = useContentState();
  const d = useDisplayL();
  const product = content?.deposits.products.find(
    (item) => item.id === params.id
  );

  if (loading || !backendAvailable || !content) {
    return <EmptySectionsSkeleton />;
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-6xl rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
        Вклад не найден.{" "}
        <Link href="/dashboard/deposits" className="font-semibold underline">
          К списку вкладов
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-4">
      <div>
        <Link
          href="/dashboard/deposits"
          className="text-xs font-semibold uppercase tracking-wide text-brand-blue"
        >
          ← Вклады
        </Link>
        <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
          Страница вклада
        </p>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          {d(product.title) || params.id}
        </h2>
      </div>
      <DepositDetailSection productId={params.id} />
    </div>
  );
}
