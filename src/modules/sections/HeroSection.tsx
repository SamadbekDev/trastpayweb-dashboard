"use client";

import { useContent, useDisplayL, emptyL } from "@/modules/content";
import { useI18n } from "@/i18n/useI18n";
import { SECTION_LABELS_BY_LANG } from "@/i18n/sectionLabels";
import { ColorPicker } from "./ColorPicker";
import {
  formatHeroBackground,
  heroBackgroundStyle,
  parseHeroBackground,
} from "./heroBackground";
import { LocalizedInput } from "./LocalizedInput";
import { DynamicField, SectionImage, SectionFrame } from "./primitives";

export function HeroSection() {
  const { content, setContent } = useContent();
  const { lang } = useI18n();
  const d = useDisplayL();
  const hero = content.hero;
  const { from, to } = parseHeroBackground(hero.backgroundColor || "");

  function patch(p: Partial<typeof hero>) {
    setContent({ ...content, hero: { ...hero, ...p } });
  }

  function setBackground(nextFrom: string, nextTo: string) {
    patch({ backgroundColor: formatHeroBackground(nextFrom, nextTo) });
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

  return (
    <SectionFrame title={d(hero.title) || SECTION_LABELS_BY_LANG[lang].hero}>
      <div
        className="mb-4 h-10 w-full rounded-lg ring-1 ring-slate-200 dark:ring-slate-700"
        style={heroBackgroundStyle(hero.backgroundColor || "")}
        title={hero.backgroundColor}
      />
      <div className="grid min-h-[340px] gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col justify-center gap-4">
          <LocalizedInput
            label="Заголовок"
            className="field text-lg font-semibold"
            value={hero.title}
            onChange={(title) => patch({ title })}
          />
          <LocalizedInput
            label="Подзаголовок"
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
                onChange={(e) => patch({ buttonHref: e.target.value })}
              />
            </DynamicField>
          </div>
          <DynamicField label="Фон (цвет или градиент)">
            <div className="space-y-3">
              <div className={`grid gap-3 ${to ? "sm:grid-cols-2" : ""}`}>
                <ColorPicker
                  label={to ? "From" : "Color"}
                  value={from}
                  onChange={(next) => setBackground(next, to)}
                />
                {to ? (
                  <ColorPicker
                    label="Куда"
                    value={to}
                    onChange={(next) => setBackground(from, next)}
                  />
                ) : null}
              </div>
              <input
                className="field max-w-full font-mono text-sm"
                value={hero.backgroundColor || ""}
                onChange={(e) => patch({ backgroundColor: e.target.value })}
                placeholder="#C5DBF5"
              />
            </div>
          </DynamicField>
        </div>
        <div className="flex flex-col gap-3">
          <SectionImage
            className="min-h-[220px] flex-1"
            label="Картинка баннера"
            src={hero.image}
            onChange={(image) => patch({ image })}
          />
          <DynamicField label="Ссылка на картинку">
            <input
              className="field"
              value={hero.image || ""}
              onChange={(e) => patch({ image: e.target.value })}
            />
          </DynamicField>
          <SectionImage
            className="min-h-[160px]"
            kind="video"
            fit="cover"
            label="Видео баннера (mp4/webm, вместо картинки)"
            src={hero.video}
            onChange={(video) => patch({ video })}
          />
          <DynamicField label="Ссылка на видео">
            <input
              className="field"
              value={hero.video || ""}
              onChange={(e) => patch({ video: e.target.value })}
              placeholder="Пусто — сайт покажет картинку / стандартное видео"
            />
          </DynamicField>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Боковые карточки
        </h3>
        <div className="grid gap-4 md:grid-cols-2">
          {hero.sideCards.map((card, index) => (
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
                label="Кнопка"
                value={card.buttonText || emptyL()}
                onChange={(buttonText) =>
                  updateSideCard(card.id, { buttonText })
                }
              />
              <LocalizedInput
                label="Бейдж"
                value={card.badge || emptyL()}
                onChange={(badge) => updateSideCard(card.id, { badge })}
              />
              <DynamicField label="Ссылка кнопки">
                <input
                  className="field text-sm"
                  value={card.buttonHref || ""}
                  onChange={(e) =>
                    updateSideCard(card.id, { buttonHref: e.target.value })
                  }
                />
              </DynamicField>
              <SectionImage
                className="h-28 w-40"
                label="Картинка карты"
                src={card.image}
                onChange={(image) => updateSideCard(card.id, { image })}
              />
            </div>
          ))}
        </div>
      </div>
    </SectionFrame>
  );
}
