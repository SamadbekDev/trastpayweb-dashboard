"use client";

import { useContent, useDisplayL, fromPlain, emptyL } from "@/modules/content";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionImage, SectionFrame } from "./primitives";

export function TrastpaySection() {
  const { content, setContent } = useContent();
  const d = useDisplayL();
  const section = content.trastpay;

  function patch(p: Partial<typeof section>) {
    setContent({ ...content, trastpay: { ...section, ...p } });
  }

  return (
    <SectionFrame title={d(section.title) || "Trastpay"}>
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-3">
          <LocalizedInput
            label="Заголовок"
            className="field text-xl font-bold"
            value={section.title}
            onChange={(title) => patch({ title })}
          />
          {section.paragraphs.map((p, index) => (
            <div key={index} className="space-y-2">
              <LocalizedInput
                label={`Paragraph ${index + 1}`}
                multiline
                rows={4}
                value={p}
                onChange={(next) =>
                  patch({
                    paragraphs: section.paragraphs.map((old, i) =>
                      i === index ? next : old
                    ),
                  })
                }
              />
              <button
                type="button"
                className="btn-danger text-xs"
                onClick={() =>
                  patch({
                    paragraphs: section.paragraphs.filter((_, i) => i !== index),
                  })
                }
              >
                Удалить абзац
              </button>
            </div>
          ))}
          <button
            type="button"
            className="btn-secondary"
            onClick={() =>
              patch({
                paragraphs: [...section.paragraphs, fromPlain("")],
              })
            }
          >
            + Абзац
          </button>
          <LocalizedInput
            label="Текст кнопки"
            value={section.ctaText}
            onChange={(ctaText) => patch({ ctaText })}
          />
          <DynamicField label="Ссылка кнопки">
            <input
              className="field"
              value={section.ctaHref || ""}
              onChange={(e) => patch({ ctaHref: e.target.value })}
            />
          </DynamicField>
        </div>
        <div className="space-y-3">
          <SectionImage
            className="min-h-[280px]"
            label="Картинка Trastpay"
            src={section.image}
            onChange={(image) => patch({ image })}
          />
          <DynamicField label="Ссылка на картинку">
            <input
              className="field"
              value={section.image || ""}
              onChange={(e) => patch({ image: e.target.value })}
            />
          </DynamicField>
        </div>
      </div>
      {section.paragraphs.length === 0 ? (
        <p className="mt-3 text-xs text-slate-500">
          Добавьте хотя бы один абзац. Пустой:{" "}
          <code>{JSON.stringify(emptyL())}</code>
        </p>
      ) : null}
    </SectionFrame>
  );
}
