"use client";

import Link from "next/link";
import { PageHeader } from "@/modules/shell/PageHeader";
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
      <div className="mx-auto max-w-6xl rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
        Вклад не найден.{" "}
        <Link href="/dashboard/deposits" className="font-semibold underline">
          К списку вкладов
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-4">
      <PageHeader
        back={{ href: "/dashboard/deposits", label: "Вклады" }}
        title={d(product.title) || params.id}
        description="Страница вклада: всё, что видит клиент, открыв этот продукт."
        section="deposits"
        sitePath={`/vklady/${encodeURIComponent(params.id)}`}
      />
      <DepositDetailSection productId={params.id} />
    </div>
  );
}
