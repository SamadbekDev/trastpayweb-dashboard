"use client";

import { useState } from "react";
import { useContent, fromPlain } from "@/modules/content";
import {
  normalizeTariffs,
  type TariffsAudienceContent,
  type TariffsContent,
} from "@/modules/content/defaultTariffs";
import { createItemId } from "./createItemId";
import { LocalizedInput } from "./LocalizedInput";
import { FileField, SectionFrame, SectionTabs } from "./primitives";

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
  const title = audience === "individual" ? "Физ. лицам" : "Юр. лицам";

  return (
    <div className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
      <h3 className="mb-4 text-sm font-semibold text-slate-800">{title}</h3>

      <div className="mb-4">
        <LocalizedInput
          label="Заголовок"
          value={data.title}
          onChange={(next) => onChange({ ...data, title: next })}
        />
      </div>

      <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
        Документы с тарифами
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
              onChange={(next) =>
                onChange({
                  ...data,
                  cards: data.cards.map((item) =>
                    item.id === card.id ? { ...item, title: next } : item
                  ),
                })
              }
            />
            <FileField
              label="PDF или ссылка"
              value={card.href}
              onChange={(href) =>
                onChange({
                  ...data,
                  cards: data.cards.map((item) =>
                    item.id === card.id ? { ...item, href } : item
                  ),
                })
              }
            />
            <button
              type="button"
              className="btn-danger justify-self-end"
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
                  href: "",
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

/** /tarify: one list of tariff documents per audience (PDF upload or link). */
export function TariffsSection() {
  const { content, setContent } = useContent();
  const section = normalizeTariffs(content.tariffs);
  const [tab, setTab] = useState<AudienceKey>("individual");

  function patch(next: Partial<TariffsContent>) {
    setContent({ ...content, tariffs: { ...section, ...next } });
  }

  return (
    <SectionFrame title="Тарифы">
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
