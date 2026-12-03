"use client";

import { useContent, useDisplayL, emptyL } from "@/modules/content";
import { useI18n } from "@/i18n/useI18n";
import { SECTION_LABELS_BY_LANG } from "@/i18n/sectionLabels";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionFrame } from "./primitives";

/**
 * Top banner of «/». The site draws its own background (blue panel + dolphin), so only
 * the texts, the button, the two side cards and the rating are editable here. The second
 * hero button takes its text from «Мобильное приложение», the office count from
 * «Офисы и банкоматы», the founding year is fixed.
 */
export function HeroSection() {
  const { content, setContent } = useContent();
  const { lang } = useI18n();
  const d = useDisplayL();
  const hero = content.hero;

  function patch(p: Partial<typeof hero>) {
    setContent({ ...content, hero: { ...hero, ...p } });
  }

  function updateSideCard(
    id: string,
    patchCard: Partial<(typeof hero.sideCards)[number]>
  ) {
    patch({
      sideCards: hero.sideCards.map((c) =>
        c.id === id ? { ...c, ...patchCard } : c
      ),
    });
  }

  const offices = content.officesPage.locations.filter((l) => l.type === "office").length;

  return (
    <SectionFrame title={d(hero.title) || SECTION_LABELS_BY_LANG[lang].hero}>
      <div className="flex flex-col gap-4">
        <LocalizedInput
          label="Заголовок"
          className="field text-lg font-semibold"
          value={hero.title}
          onChange={(title) => patch({ title })}
        />
        <LocalizedInput
          label="Подзаголовок (также показывается над блоком продуктов)"
          value={hero.subtitle}
          onChange={(subtitle) => patch({ subtitle })}
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <LocalizedInput
            label="Текст кнопки"
            value={hero.buttonText}
            onChange={(buttonText) => patch({ buttonText })}
          />
          <DynamicField label="Ссылка кнопки">
            <input
              className="field"
              value={hero.buttonHref ?? ""}
              placeholder="/vklady"
              onChange={(e) => patch({ buttonHref: e.target.value })}
            />
          </DynamicField>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Рейтинг банка
        </h3>
        <div className="grid gap-3 sm:grid-cols-[12rem_1fr]">
          <DynamicField label="Значение">
            <input
              className="field"
              value={hero.ratingValue ?? ""}
              placeholder="B+/B"
              onChange={(e) => patch({ ratingValue: e.target.value })}
            />
          </DynamicField>
          <LocalizedInput
            label="Подпись"
            value={hero.ratingLabel ?? emptyL()}
            onChange={(ratingLabel) => patch({ ratingLabel })}
          />
        </div>
        <p className="text-xs text-slate-500">
          Рядом на сайте: «1994 — год основания» и число офисов ({offices}) из раздела
          «Офисы и банкоматы».
        </p>
      </div>

      <div className="mt-6 space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Боковые карточки (до 2)
        </h3>
        <div className="grid gap-4 md:grid-cols-2">
          {hero.sideCards.slice(0, 2).map((card, index) => (
            <div
              key={card.id}
              className="flex flex-col gap-2 rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-200"
            >
              <p className="text-[10px] font-semibold uppercase text-slate-400">
                Card {index + 1}
              </p>
              <LocalizedInput
                label="Заголовок"
                value={card.title}
                onChange={(title) => updateSideCard(card.id, { title })}
              />
              <LocalizedInput
                label="Подзаголовок"
                multiline
                value={card.subtitle || emptyL()}
                onChange={(subtitle) => updateSideCard(card.id, { subtitle })}
              />
              <LocalizedInput
                label="Бейдж"
                value={card.badge || emptyL()}
                onChange={(badge) => updateSideCard(card.id, { badge })}
              />
            </div>
          ))}
        </div>
      </div>
    </SectionFrame>
  );
}
