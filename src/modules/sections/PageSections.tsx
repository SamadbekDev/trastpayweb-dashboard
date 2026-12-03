"use client";

import { useContent } from "@/modules/content";
import { SectionFrame } from "./primitives";
import { StructuredSectionEditor } from "./StructuredEditor";

type PageKey = "business" | "about" | "investors" | "appeals";
type Part = { id: string; label: string; hint?: string };

/** One free-form page section of the content, edited part by part. */
function PageSectionEditor({ sectionKey, title, parts }: { sectionKey: PageKey; title: string; parts: Part[] }) {
  const { content, setContent } = useContent();
  const value = (content[sectionKey] ?? {}) as Record<string, unknown>;
  return (
    <SectionFrame title={title}>
      <StructuredSectionEditor value={value} parts={parts} onChange={(next) => setContent({ ...content, [sectionKey]: next })} />
    </SectionFrame>
  );
}

export function BusinessSection() {
  return (
    <PageSectionEditor
      sectionKey="business"
      title="Корпоративным клиентам"
      parts={[
        { id: "products", label: "Продукты", hint: "Карточки каталога /biznes. «category» — фильтр (financing, payments, ved, savings, services)." },
        { id: "categories", label: "Фильтры" },
        { id: "details", label: "Страницы продуктов", hint: "Страницы /biznes/<slug>: шапка, условия, документы, преимущества и вопросы." },
        { id: "cards", label: "Корпоративные карты" },
        { id: "tariffPlans", label: "Тарифные планы РКО" },
        { id: "onlineFeatures", label: "Trust Bank Business" },
        { id: "credits", label: "Кредиты для бизнеса", hint: "Каталог /biznes/kredity: шапка, задачи, популярные, программы, транспорт, заявка, вопросы." },
      ]}
    />
  );
}

export function AboutSection() {
  return (
    <PageSectionEditor
      sectionKey="about"
      title="О банке"
      parts={[
        { id: "management", label: "Правление", hint: "/o-banke/pravlenie: руководство, часы приёма и телефоны." },
        { id: "ratings", label: "Рейтинги", hint: "/o-banke/reytingi: текущий рейтинг, история и файлы." },
        { id: "businessPlan", label: "Бизнес-план", hint: "/o-banke/biznes-plan: задачи и архив по годам." },
        { id: "charterDocs", label: "Устав" },
        { id: "legalDocs", label: "Правоустанавливающие документы" },
      ]}
    />
  );
}

export function InvestorsSection() {
  return (
    <PageSectionEditor
      sectionKey="investors"
      title="Акционерам и инвесторам"
      parts={[
        { id: "overview", label: "Главная страница раздела", hint: "/aktsioneram: шапка, цифры, карточки разделов, подписи блоков. «Адрес страницы (slug)» карточки — куда она ведёт." },
        { id: "nav", label: "Меню и заголовки страниц", hint: "Названия групп и страниц, подзаголовки в шапке. «id» страницы = её адрес, менять нельзя — только тексты." },
        { id: "pageTexts", label: "Тексты страниц", hint: "Заголовки, пояснения, подписи колонок и кнопок на каждой странице раздела." },
        { id: "ui", label: "Общие подписи", hint: "Хлебные крошки и «Предыдущий / Следующий раздел»." },
        { id: "finReports", label: "Финансовая отчётность" },
        { id: "issuerReports", label: "Отчёты эмитента" },
        { id: "capitalStats", label: "Капитал: цифры" },
        { id: "capitalSplit", label: "Капитал: доли" },
        { id: "over20", label: "Акционеры > 20%" },
        { id: "over5", label: "Акционеры > 5%" },
        { id: "shareIssues", label: "Эмиссии" },
        { id: "dividendRows", label: "Дивиденды: таблица" },
        { id: "dividendBars", label: "Дивиденды: график" },
        { id: "profitDocs", label: "Распределение прибыли" },
        { id: "board", label: "Наблюдательный совет" },
        { id: "affiliates", label: "Аффилированные лица" },
        { id: "affiliateKinds", label: "Виды аффилированности" },
        { id: "corporateDocs", label: "Корпоративные документы" },
        { id: "comply", label: "Comply or Explain" },
        { id: "meetings", label: "Общие собрания" },
        { id: "facts", label: "Существенные факты" },
        { id: "faq", label: "Горячая линия: вопросы" },
      ]}
    />
  );
}

export function AppealsSection() {
  return (
    <PageSectionEditor
      sectionKey="appeals"
      title="Обращения граждан"
      parts={[
        { id: "reception", label: "График приёма", hint: "Приём граждан руководством банка (/obrashcheniya)." },
        { id: "stats", label: "Статистика обращений" },
      ]}
    />
  );
}
