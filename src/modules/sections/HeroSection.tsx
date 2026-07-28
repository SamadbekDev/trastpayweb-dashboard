"use client";

import { useContent, useDisplayL } from "@/modules/content";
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
  const d = useDisplayL();
  const hero = content.hero;
  const { from, to } = parseHeroBackground(hero.backgroundColor);

  function patch(p: Partial<typeof hero>) {
    setContent({ ...content, hero: { ...hero, ...p } });
  }

  function setBackground(nextFrom: string, nextTo: string) {
    patch({ backgroundColor: formatHeroBackground(nextFrom, nextTo) });
  }

  return (
    <SectionFrame title={d(hero.title) || "Hero"}>
      <div
        className="mb-4 h-10 w-full rounded-lg ring-1 ring-slate-200 dark:ring-slate-700"
        style={heroBackgroundStyle(hero.backgroundColor)}
        title={hero.backgroundColor}
      />
      <div className="grid min-h-[340px] gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col justify-center gap-4">
          <LocalizedInput
            label="Large Headline Text"
            className="field text-lg font-semibold"
            value={hero.title}
            onChange={(title) => patch({ title })}
          />
          <LocalizedInput
            label="Sub-headline / Highlight"
            value={hero.highlightText}
            onChange={(highlightText) => patch({ highlightText })}
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <LocalizedInput
              label="Button Text"
              value={hero.buttonText}
              onChange={(buttonText) => patch({ buttonText })}
            />
            <DynamicField label="Dynamic URL Link">
              <input
                className="field"
                value={hero.buttonHref ?? ""}
                onChange={(e) => patch({ buttonHref: e.target.value })}
              />
            </DynamicField>
          </div>
          <DynamicField label="Background (solid or gradient)">
            <div className="space-y-3">
              <div className={`grid gap-3 ${to ? "sm:grid-cols-2" : ""}`}>
                <ColorPicker
                  label={to ? "From" : "Color"}
                  value={from}
                  onChange={(next) => setBackground(next, to)}
                />
                {to ? (
                  <ColorPicker
                    label="To"
                    value={to}
                    onChange={(next) => setBackground(from, next)}
                  />
                ) : null}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  className="field max-w-full flex-1 font-mono text-sm"
                  value={hero.backgroundColor}
                  onChange={(e) => patch({ backgroundColor: e.target.value })}
                  placeholder="#08192B #1B5491"
                />
                {to ? (
                  <button
                    type="button"
                    className="btn-secondary text-xs"
                    onClick={() => setBackground(from, "")}
                  >
                    Только один цвет
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn-secondary text-xs"
                    onClick={() => setBackground(from, "#1B5491")}
                  >
                    Добавить градиент
                  </button>
                )}
              </div>
              <p className="text-[11px] text-slate-500">
                Один цвет: <code className="text-slate-700">#08192B</code>.
                Градиент:{" "}
                <code className="text-slate-700">#08192B #1B5491</code>
              </p>
            </div>
          </DynamicField>
        </div>
        <div className="flex flex-col gap-3">
          <SectionImage
            className="min-h-[220px] flex-1"
            label="3D Illustration / Graphic Image"
            src={hero.image}
            onChange={(image) => patch({ image })}
          />
          <DynamicField label="Image URL">
            <input
              className="field"
              value={hero.image}
              onChange={(e) => patch({ image: e.target.value })}
              placeholder="URL или drop / клик выше"
            />
          </DynamicField>
        </div>
      </div>
    </SectionFrame>
  );
}
