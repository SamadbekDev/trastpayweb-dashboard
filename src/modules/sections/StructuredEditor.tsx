"use client";

import { useState } from "react";
import { useDisplayL, emptyL } from "@/modules/content";
import { createItemId } from "./createItemId";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, FileField, SectionImage, SectionTabs } from "./primitives";

/**
 * Generic editor of a free-form page section (business / about / investors / appeals). The shape comes from
 * the stored data itself: { ru, uz, en } → translated input, links → file / link field, pictures → image
 * upload, lists → cards that can be added, moved and removed (a new item copies the shape of the first one).
 */

type Json = unknown;
type Obj = Record<string, Json>;

const isObj = (v: Json): v is Obj => Boolean(v) && typeof v === "object" && !Array.isArray(v);
const isL = (v: Json): v is { ru: string; uz: string; en: string } =>
  isObj(v) && "ru" in v && Object.keys(v).every((k) => k === "ru" || k === "uz" || k === "en");

const FILE_KEYS = /^(href|url|file|.*Href|bookingUrl)$/;
const IMAGE_KEYS = /^(image|.*Image)$/;
const HIDDEN_KEYS = new Set(["id"]);

/** Field captions of the page sections (fallback: the key itself). */
const LABELS: Record<string, string> = {
  title: "Заголовок",
  text: "Текст",
  label: "Подпись",
  name: "Название / ФИО",
  role: "Должность",
  position: "Должность",
  duties: "Обязанности",
  education: "Образование",
  experience: "Стаж",
  hours: "Часы приёма",
  days: "Дни приёма",
  phone: "Телефон",
  meta: "Подпись файла (тип, размер)",
  href: "Файл или ссылка",
  url: "Ссылка",
  bookingUrl: "Ссылка «Записаться на приём»",
  image: "Картинка",
  year: "Год",
  docs: "Документы",
  tags: "Метки фильтра",
  value: "Значение",
  values: "Значения по годам",
  share: "Доля",
  count: "Количество акций",
  pct: "Процент (число)",
  color: "Цвет",
  chair: "Председатель",
  active: "Выделить",
  day: "День (дд.мм)",
  kind: "Тип",
  published: "Дата публикации",
  code: "Код",
  date: "Дата",
  agency: "Агентство",
  rating: "Рейтинг",
  outlook: "Прогноз",
  source: "Источник и дата",
  history: "История рейтингов",
  description: "Описание",
  subtitle: "Подзаголовок",
  badge: "Бейдж",
  slug: "Адрес страницы (slug)",
  category: "Категория",
  rateLabel: "Ставка",
  termLabel: "Срок / сумма",
  highlights: "Пункты",
  orderHref: "Ссылка «Оформить»",
  detailHref: "Ссылка «Подробнее»",
  heroMetricLabel: "Главный показатель: подпись",
  heroMetricValue: "Главный показатель: значение",
  heroMetricSub: "Главный показатель: пояснение",
  heroFacts: "Факты в шапке",
  conditions: "Условия",
  note: "Примечание",
  documents: "Необходимые документы",
  benefits: "Преимущества",
  faq: "Частые вопросы",
  q: "Вопрос",
  a: "Ответ",
  stats: "Показатели",
  chips: "Метки",
  programs: "Программы",
  icon: "Иконка",
  group: "Группа",
  tag: "Надпись над заголовком",
  primary: "Основная кнопка",
  secondary: "Вторая кнопка",
  cta: "Кнопка",
  tabs: "Вкладки",
  companyPlaceholder: "Поле «Компания»",
  phonePlaceholder: "Маска телефона",
  phoneLabel: "Поле «Телефон»",
  submit: "Кнопка отправки",
  consent: "Согласие",
  total: "Всего",
  resolved: "Результат",
  members: "Сотрудники",
  // «Акционерам и инвесторам»: page texts (overview / nav / pageTexts / ui)
  eyebrow: "Надпись над заголовком",
  lead: "Пояснение под заголовком",
  primaryCta: "Основная кнопка",
  secondaryCta: "Вторая кнопка",
  kpi: "Цифры в шапке",
  sectionsEyebrow: "Надпись над первой группой",
  sectionsLead: "Пояснение первой группы",
  groupsEyebrow: "Надпись над остальными группами",
  groups: "Группы",
  cards: "Карточки",
  finEyebrow: "Финансы: надпись",
  finTitle: "Финансы: заголовок",
  finLead: "Финансы: пояснение",
  finKpi: "Финансы: показатели",
  finSource: "Финансы: подпись под значением",
  reportsEyebrow: "Отчётность: надпись",
  reportsTitle: "Отчётность: заголовок",
  reportsAll: "Отчётность: кнопка «Все»",
  reportsMore: "Отчётность: ссылка карточки",
  reports: "Отчётность: карточки",
  capitalEyebrow: "Капитал: надпись",
  capitalTitle: "Капитал: заголовок блока",
  capitalPanel: "Капитал: заголовок панели",
  capitalNote: "Капитал: примечание",
  capitalMore: "Капитал: ссылка",
  dividendsPanel: "Дивиденды: заголовок панели",
  dividendsLead: "Дивиденды: пояснение",
  dividendsMore: "Дивиденды: ссылка",
  eventsEyebrow: "События: надпись",
  eventsTitle: "События: заголовок",
  meetingsPanel: "Собрания: заголовок панели",
  meetingsMore: "Собрания: ссылка",
  disclosurePanel: "Раскрытие: заголовок панели",
  disclosureMore: "Раскрытие: ссылка",
  hotlineEyebrow: "Горячая линия: надпись",
  hotlineTitle: "Горячая линия: заголовок",
  hotlineLead: "Горячая линия: пояснение",
  hotlineHref: "Горячая линия: ссылка «Позвонить» (tel:…)",
  callCta: "Кнопка «Позвонить»",
  askCta: "Кнопка «Задать вопрос»",
  overviewTitle: "Пункт меню «Обзор»",
  pages: "Страницы",
  home: "Крошка «Главная»",
  sectionTitle: "Название раздела",
  prev: "«Предыдущий раздел»",
  next: "«Следующий раздел»",
  finReports: "Финансовая отчётность",
  issuerReports: "Отчёты эмитента",
  comply: "Comply or Explain",
  capital: "Структура капитала",
  securities: "Эмиссии ценных бумаг",
  dividends: "Дивиденды",
  buyback: "Выкуп акций",
  board: "Наблюдательный совет",
  affiliates: "Аффилированные лица",
  corporateDocs: "Корпоративные документы",
  meetings: "Общие собрания",
  facts: "Существенные факты",
  analytics: "Аналитические обзоры",
  hotline: "Горячая линия",
  filters: "Фильтры",
  filter: "Метка фильтра (пусто = все)",
  tail: "Примечание внизу",
  donutValue: "Число в круге",
  donutLabel: "Подпись в круге",
  splitNote: "Примечание к долям",
  over20Title: "Заголовок «свыше 20%»",
  over5Title: "Заголовок «свыше 5%»",
  over5Note: "Примечание «свыше 5%»",
  colHolder: "Колонка «Акционер»",
  colShare: "Колонка «Доля»",
  colCount: "Колонка «Количество»",
  sharesTitle: "Акции: заголовок",
  sharesLead: "Акции: пояснение",
  bondsTitle: "Облигации: заголовок",
  bondsEmpty: "Облигации: текст «нет документов»",
  certificatesTitle: "Сертификаты: заголовок",
  certificatesEmpty: "Сертификаты: текст «нет документов»",
  emptyTitle: "Заголовок «пусто»",
  emptyText: "Текст «пусто»",
  colIndicator: "Колонка «Показатель»",
  chartTitle: "Заголовок графика",
  profitTitle: "Распределение прибыли: заголовок",
  profitNote: "Распределение прибыли: примечание",
  contactsTitle: "Контакты: заголовок",
  phones: "Телефоны",
  steps: "Шаги",
  member: "Подпись «Член совета»",
  kindsTitle: "Заголовок «Кто публикуется»",
  codeTitle: "Кодекс: заголовок",
  codeLinkTitle: "Кодекс: ссылка",
  codeLinkText: "Кодекс: пояснение",
  filterAll: "Фильтр «Все»",
  filterAnnual: "Фильтр «Годовые»",
  filterExtra: "Фильтр «Внеочередные»",
  filterArchive: "Фильтр «Архив»",
  annual: "Бейдж «Годовое»",
  extra: "Бейдж «Внеочередное»",
  past: "Бейдж «Прошедшее»",
  publishedLabel: "«Дата публикации»",
  cardNote: "Пояснение в карточке",
  archiveNote: "Примечание об архиве",
  search: "Поле поиска",
  records: "Ссылка «Записи»",
  imageStub: "Заглушка картинки",
  coverCaption: "Подпись обложки",
  reviewTitle: "Обзор: заголовок",
  reviewText: "Обзор: текст",
  reviewHref: "Обзор: файл или ссылка",
  read: "Ссылка «Читать»",
  hotlineLabel: "Горячая линия: подпись",
  hotlinePhone: "Горячая линия: телефон",
  hotlineHours: "Горячая линия: часы",
  securitiesLabel: "Управление ЦБ: подпись",
  securitiesPhone: "Управление ЦБ: телефон",
  securitiesExt: "Управление ЦБ: внутренние номера",
  askTitle: "Форма: заголовок",
  askLead: "Форма: пояснение",
  nameLabel: "Поле «ФИО»",
  namePlaceholder: "Подсказка «ФИО»",
  emailLabel: "Поле «E-mail»",
  subjectLabel: "Поле «Тема»",
  subjectPlaceholder: "Подсказка «Тема»",
  messageLabel: "Поле «Сообщение»",
  messagePlaceholder: "Подсказка «Сообщение»",
  sent: "Сообщение после отправки",
  faqTitle: "Вопросы: заголовок",
  faqLead: "Вопросы: пояснение",
  faqAnswer: "Ответ по умолчанию",
};

const caption = (key: string) => LABELS[key] ?? key;

/** Same shape as `v`, with empty texts and new ids. */
function blank(v: Json, key = ""): Json {
  if (isL(v)) return emptyL();
  if (Array.isArray(v)) return v.length && isObj(v[0]) ? [blank(v[0])] : [];
  if (isObj(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === "id" ? createItemId(key || "item") : blank(x, k)]));
  if (typeof v === "number") return 0;
  if (typeof v === "boolean") return false;
  return "";
}

function move<T>(list: T[], i: number, d: -1 | 1): T[] {
  const j = i + d;
  if (j < 0 || j >= list.length) return list;
  const next = [...list];
  [next[i], next[j]] = [next[j], next[i]];
  return next;
}

function Field({ k, value, onChange }: { k: string; value: Json; onChange: (v: Json) => void }) {
  const label = caption(k);
  if (isL(value)) {
    const long = Math.max(value.ru.length, value.uz.length, value.en.length) > 90;
    return <LocalizedInput label={label} value={value} multiline={long} rows={long ? 4 : 3} onChange={onChange} />;
  }
  if (typeof value === "boolean")
    return (
      <label className="flex items-center gap-2 pt-6 text-sm text-slate-700 dark:text-slate-200">
        <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} />
        {label}
      </label>
    );
  if (typeof value === "number")
    return (
      <DynamicField label={label}>
        <input className="field text-sm" type="number" step="any" value={value} onChange={(e) => onChange(Number(e.target.value))} />
      </DynamicField>
    );
  if (typeof value === "string" && IMAGE_KEYS.test(k)) return <SectionImage className="h-32" label={label} src={value} onChange={onChange} />;
  if (typeof value === "string" && FILE_KEYS.test(k)) return <FileField label={label} value={value} onChange={onChange} />;
  if (typeof value === "string")
    return (
      <DynamicField label={label}>
        <input className="field text-sm" value={value} onChange={(e) => onChange(e.target.value)} />
      </DynamicField>
    );
  return null;
}

/** Card heading of a list item: its title / name / label / year. */
function useItemTitle() {
  const d = useDisplayL();
  return (item: Json, index: number) => {
    if (isObj(item))
      for (const k of ["title", "name", "label", "year", "text", "q", "agency", "code"]) {
        const v = item[k];
        const s = typeof v === "string" ? v : isL(v) ? d(v) : "";
        if (s.trim()) return `${index + 1}. ${s.length > 90 ? `${s.slice(0, 90)}…` : s}`;
      }
    return `${index + 1}.`;
  };
}

function ListEditor({ k, value, onChange }: { k: string; value: Json[]; onChange: (v: Json[]) => void }) {
  const titleOf = useItemTitle();
  const [open, setOpen] = useState<number | null>(null);
  const simple = value.every((x) => !isObj(x) || isL(x) || Object.keys(x).filter((key) => !HIDDEN_KEYS.has(key)).length <= 1);

  return (
    <div className="space-y-2">
      {value.map((item, i) => {
        const id = isObj(item) && typeof item.id === "string" ? item.id : String(i);
        const controls = (
          <div className="flex shrink-0 items-center gap-1">
            <button type="button" className="btn-secondary px-2 text-xs" disabled={i === 0} onClick={() => onChange(move(value, i, -1))} aria-label="Выше">
              ↑
            </button>
            <button type="button" className="btn-secondary px-2 text-xs" disabled={i === value.length - 1} onClick={() => onChange(move(value, i, 1))} aria-label="Ниже">
              ↓
            </button>
            <button
              type="button"
              className="btn-danger text-xs"
              disabled={value.length === 1}
              title={value.length === 1 ? "Последний элемент нельзя удалить — очистите его поля" : undefined}
              onClick={() => window.confirm(`Удалить «${titleOf(item, i)}»?`) && onChange(value.filter((_, j) => j !== i))}
            >
              ✕
            </button>
          </div>
        );
        const set = (next: Json) => onChange(value.map((x, j) => (j === i ? next : x)));
        if (simple)
          return (
            <div key={id} className="flex items-start gap-2 rounded-lg bg-slate-50 p-2 dark:bg-slate-800/60">
              <div className="min-w-0 flex-1">
                <Node value={item} onChange={set} />
              </div>
              <div className="pt-6">{controls}</div>
            </div>
          );
        return (
          <div key={id} className="rounded-lg bg-slate-50 ring-1 ring-slate-200 dark:bg-slate-800/60 dark:ring-slate-700">
            <div className="flex items-center gap-2 p-2">
              <button type="button" className="min-w-0 flex-1 truncate text-left text-sm font-medium text-slate-800 dark:text-slate-100" onClick={() => setOpen(open === i ? null : i)}>
                {open === i ? "▾" : "▸"} {titleOf(item, i)}
              </button>
              {controls}
            </div>
            {open === i ? (
              <div className="border-t border-slate-200 p-3 dark:border-slate-700">
                <Node value={item} onChange={set} />
              </div>
            ) : null}
          </div>
        );
      })}
      {value.length ? (
        <button
          type="button"
          className="btn-secondary text-xs"
          onClick={() => {
            onChange([...value, blank(value[0], k)]);
            setOpen(value.length);
          }}
        >
          + Добавить
        </button>
      ) : null}
    </div>
  );
}

/** Any value of a section: object → its fields, list → cards, scalar → input. */
export function Node({ value, onChange, k = "" }: { value: Json; onChange: (v: Json) => void; k?: string }) {
  if (Array.isArray(value)) return <ListEditor k={k} value={value} onChange={onChange} />;
  if (!isObj(value) || isL(value)) return <Field k={k} value={value} onChange={onChange} />;

  const entries = Object.entries(value).filter(([key]) => !HIDDEN_KEYS.has(key));
  const scalars = entries.filter(([, v]) => !Array.isArray(v) && (!isObj(v) || isL(v)));
  const nested = entries.filter(([, v]) => Array.isArray(v) || (isObj(v) && !isL(v)));
  const set = (key: string, v: Json) => onChange({ ...value, [key]: v });

  return (
    <div className="space-y-4">
      {scalars.length ? (
        <div className="grid gap-3 md:grid-cols-2">
          {scalars.map(([key, v]) => (
            <div key={key} className={isL(v) && Math.max(v.ru.length, v.uz.length, v.en.length) > 90 ? "md:col-span-2" : undefined}>
              <Field k={key} value={v} onChange={(x) => set(key, x)} />
            </div>
          ))}
        </div>
      ) : null}
      {nested.map(([key, v]) => (
        <div key={key}>
          <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">{caption(key)}</h4>
          <Node k={key} value={v} onChange={(x) => set(key, x)} />
        </div>
      ))}
    </div>
  );
}

/** A section as tabs of its top-level parts. */
export function StructuredSectionEditor({
  value,
  onChange,
  parts,
}: {
  value: Obj;
  onChange: (next: Obj) => void;
  /** top-level keys in display order with their captions */
  parts: ReadonlyArray<{ id: string; label: string; hint?: string }>;
}) {
  const available = parts.filter((p) => p.id in value);
  const [tab, setTab] = useState(available[0]?.id ?? "");
  const part = available.find((p) => p.id === tab);
  if (!available.length) return <p className="text-sm text-slate-500">Нет данных. Перезапустите dashboard-api — раздел заполнится автоматически.</p>;
  return (
    <>
      <SectionTabs tabs={available} active={tab} onChange={setTab} />
      {part?.hint ? <p className="mb-4 text-sm text-slate-500">{part.hint}</p> : null}
      {part ? <Node k={part.id} value={value[part.id]} onChange={(v) => onChange({ ...value, [part.id]: v })} /> : null}
    </>
  );
}
