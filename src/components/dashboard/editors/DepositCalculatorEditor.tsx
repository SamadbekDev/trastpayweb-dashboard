"use client";

import { useContent } from "../ContentProvider";
import { ColorPicker } from "../ui/ColorPicker";

export function DepositCalculatorEditor() {
  const { content, setContent } = useContent();
  const c = content.depositCalculator;

  function patch(p: Partial<typeof c>) {
    setContent({ ...content, depositCalculator: { ...c, ...p } });
  }

  return (
    <div className="space-y-5">
      <div>
        <label className="label">Текст баннера оферты</label>
        <input
          className="field"
          value={c.offerBannerText}
          onChange={(e) => patch({ offerBannerText: e.target.value })}
        />
      </div>
      <div>
        <label className="label">Кнопка баннера</label>
        <input
          className="field"
          value={c.offerBannerButtonText}
          onChange={(e) => patch({ offerBannerButtonText: e.target.value })}
        />
      </div>
      <div>
        <label className="label">Заголовок формы</label>
        <input
          className="field"
          value={c.title}
          onChange={(e) => patch({ title: e.target.value })}
        />
      </div>
      <div>
        <label className="label">Подпись валюты</label>
        <input
          className="field"
          value={c.currencyLabel}
          onChange={(e) => patch({ currencyLabel: e.target.value })}
        />
      </div>
      <div className="card-panel space-y-2">
        <h3 className="text-sm font-semibold">Опции валюты</h3>
        {c.currencyOptions.map((opt, idx) => (
          <input
            key={opt.id}
            className="field"
            value={opt.label}
            onChange={(e) => {
              const currencyOptions = c.currencyOptions.map((o, i) =>
                i === idx ? { ...o, label: e.target.value } : o
              );
              patch({ currencyOptions });
            }}
          />
        ))}
      </div>
      <div>
        <label className="label">Подпись срока</label>
        <input
          className="field"
          value={c.termLabel}
          onChange={(e) => patch({ termLabel: e.target.value })}
        />
      </div>
      <div>
        <label className="label">Подпись суммы</label>
        <input
          className="field"
          value={c.amountLabel}
          onChange={(e) => patch({ amountLabel: e.target.value })}
        />
      </div>
      <div>
        <label className="label">Чекбокс пополнения</label>
        <input
          className="field"
          value={c.replenishableLabel}
          onChange={(e) => patch({ replenishableLabel: e.target.value })}
        />
      </div>
      <ColorPicker
        label="Цвет блока ставки"
        value={c.rateBoxColor}
        onChange={(rateBoxColor) => patch({ rateBoxColor })}
      />
      <div>
        <label className="label">Подпись ставки</label>
        <input
          className="field"
          value={c.rateLabel}
          onChange={(e) => patch({ rateLabel: e.target.value })}
        />
      </div>
      <div>
        <label className="label">Подпись доходности</label>
        <input
          className="field"
          value={c.yieldLabel}
          onChange={(e) => patch({ yieldLabel: e.target.value })}
        />
      </div>
      <div>
        <label className="label">Подпись суммы в конце</label>
        <input
          className="field"
          value={c.endAmountLabel}
          onChange={(e) => patch({ endAmountLabel: e.target.value })}
        />
      </div>
      <div>
        <label className="label">Юридический текст</label>
        <textarea
          className="field min-h-[60px]"
          value={c.legalText}
          onChange={(e) => patch({ legalText: e.target.value })}
        />
      </div>
      <div>
        <label className="label">Подпись результата</label>
        <input
          className="field"
          value={c.resultLabel}
          onChange={(e) => patch({ resultLabel: e.target.value })}
        />
      </div>
      <div>
        <label className="label">Сноска</label>
        <textarea
          className="field min-h-[60px]"
          value={c.resultNote}
          onChange={(e) => patch({ resultNote: e.target.value })}
        />
      </div>
      <div>
        <label className="label">Текст CTA</label>
        <input
          className="field"
          value={c.ctaText}
          onChange={(e) => patch({ ctaText: e.target.value })}
        />
      </div>
    </div>
  );
}
