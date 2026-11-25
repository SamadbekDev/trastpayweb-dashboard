"use client";

import { useState } from "react";
import { useContent, fromPlain } from "@/modules/content";
import {
  createDefaultTariffs,
  type TariffsAudienceContent,
  type TariffsContent,
} from "@/modules/content/defaultTariffs";
import { createItemId } from "./createItemId";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionFrame, SectionTabs } from "./primitives";

type AudienceKey = "individual" | "corporate";

function AudienceEditor({
  audience,
  data,
  onChange,
}: {
  audience: AudienceKey;
  data: TariffsAudienceContent;
  onChange: (next: TariffsAudienceContent) => void;
}) {
  const title =
    audience === "individual" ? "Физ. лицам" : "Юр. лицам";

  return (
    <div className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
      <h3 className="mb-4 text-sm font-semibold text-slate-800">{title}</h3>

      <div className="mb-4 grid gap-3">
        <LocalizedInput
          label="Заголовок hero"
          value={data.title}
          onChange={(title) => onChange({ ...data, title })}
        />
        <LocalizedInput
          label="Описание hero"
          multiline
          rows={3}
          value={data.description}
          onChange={(description) => onChange({ ...data, description })}
        />
        <LocalizedInput
          label="Заголовок быстрых ссылок"
          value={data.quickLinksTitle}
          onChange={(quickLinksTitle) =>
            onChange({ ...data, quickLinksTitle })
          }
        />
        <LocalizedInput
          label="Заголовок сетки"
          value={data.sectionTitle}
          onChange={(sectionTitle) => onChange({ ...data, sectionTitle })}
        />
        <LocalizedInput
          label="Подсказка сетки"
          value={data.sectionHint}
          onChange={(sectionHint) => onChange({ ...data, sectionHint })}
        />
      </div>

      <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
        Быстрые ссылки
      </h4>
      <div className="mb-4 grid gap-2">
        {data.quickLinks.map((link) => (
          <div
            key={link.id}
            className="grid gap-2 rounded-lg bg-slate-50 p-3 ring-1 ring-slate-200"
          >
            <LocalizedInput
              label="Текст"
              value={link.label}
              onChange={(label) =>
                onChange({
                  ...data,
                  quickLinks: data.quickLinks.map((item) =>
                    item.id === link.id ? { ...item, label } : item
                  ),
                })
              }
            />
            <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
              <DynamicField label="Ссылка">
                <input
                  className="field text-sm"
                  value={link.href}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      quickLinks: data.quickLinks.map((item) =>
                        item.id === link.id
                          ? { ...item, href: e.target.value }
                          : item
                      ),
                    })
                  }
                />
              </DynamicField>
              <button
                type="button"
                className="btn-danger self-end"
                onClick={() =>
                  onChange({
                    ...data,
                    quickLinks: data.quickLinks.filter(
                      (item) => item.id !== link.id
                    ),
                  })
                }
              >
                Удалить
              </button>
            </div>
          </div>
        ))}
        <button
          type="button"
          className="btn-secondary"
          onClick={() =>
            onChange({
              ...data,
              quickLinks: [
                ...data.quickLinks,
                {
                  id: createItemId("tlink"),
                  label: fromPlain("Новая ссылка ↗"),
                  href: "#",
                },
              ],
            })
          }
        >
          + Ссылка
        </button>
      </div>

      <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
        Карточки тарифов
      </h4>
      <div className="grid gap-2">
        {data.cards.map((card) => (
          <div
            key={card.id}
            className="grid gap-2 rounded-lg bg-slate-50 p-3 ring-1 ring-slate-200"
          >
            <LocalizedInput
              label="Название"
              value={card.title}
              onChange={(title) =>
                onChange({
                  ...data,
                  cards: data.cards.map((item) =>
                    item.id === card.id ? { ...item, title } : item
                  ),
                })
              }
            />
            <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
              <DynamicField label="PDF или ссылка">
                <input
                  className="field text-sm"
                  value={card.href}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      cards: data.cards.map((item) =>
                        item.id === card.id
                          ? { ...item, href: e.target.value }
                          : item
                      ),
                    })
                  }
                />
              </DynamicField>
              <button
                type="button"
                className="btn-danger self-end"
                onClick={() =>
                  onChange({
                    ...data,
                    cards: data.cards.filter((item) => item.id !== card.id),
                  })
                }
              >
                Удалить
              </button>
            </div>
          </div>
        ))}
        <button
          type="button"
          className="btn-secondary"
          onClick={() =>
            onChange({
              ...data,
              cards: [
                ...data.cards,
                {
                  id: createItemId("ttariff"),
                  title: fromPlain("Новый тариф"),
                  href: "#",
                },
              ],
            })
          }
        >
          + Тариф
        </button>
      </div>
    </div>
  );
}

export function TariffsSection() {
  const { content, setContent } = useContent();
  const section = (content.tariffs ??
    createDefaultTariffs()) as TariffsContent;
  const [tab, setTab] = useState<AudienceKey>("individual");

  function patch(next: Partial<TariffsContent>) {
    setContent({ ...content, tariffs: { ...section, ...next } });
  }

  return (
    <SectionFrame title="Тарифы">
      <div className="mb-4">
        <LocalizedInput
          label="Текст ссылки на PDF"
          value={section.detailLinkLabel}
          onChange={(detailLinkLabel) => patch({ detailLinkLabel })}
        />
      </div>

      <SectionTabs
        tabs={[
          { id: "individual", label: "Физ. лицам" },
          { id: "corporate", label: "Юр. лицам" },
        ]}
        active={tab}
        onChange={setTab}
        className="mb-4"
      />

      <AudienceEditor
        audience={tab}
        data={section[tab]}
        onChange={(next) => patch({ [tab]: next })}
      />
    </SectionFrame>
  );
}
