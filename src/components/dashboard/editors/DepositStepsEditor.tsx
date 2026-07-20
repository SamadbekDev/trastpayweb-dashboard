"use client";

import { useContent } from "../ContentProvider";

function uid() {
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function DepositStepsEditor() {
  const { content, setContent } = useContent();
  const section = content.depositSteps;

  return (
    <div className="space-y-6">
      <div>
        <label className="label">Заголовок секции</label>
        <input
          className="field"
          value={section.title}
          onChange={(e) =>
            setContent({
              ...content,
              depositSteps: { ...section, title: e.target.value },
            })
          }
        />
      </div>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold">Шаги</h3>
          <button
            type="button"
            className="btn-secondary"
            onClick={() =>
              setContent({
                ...content,
                depositSteps: {
                  ...section,
                  steps: [
                    ...section.steps,
                    {
                      id: uid(),
                      number: section.steps.length + 1,
                      text: "Новый шаг",
                    },
                  ],
                },
              })
            }
          >
            + Добавить шаг
          </button>
        </div>
        {section.steps.map((step, index) => (
          <div key={step.id} className="card-panel space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400">Шаг {index + 1}</span>
              <button
                type="button"
                className="btn-danger"
                onClick={() =>
                  setContent({
                    ...content,
                    depositSteps: {
                      ...section,
                      steps: section.steps
                        .filter((s) => s.id !== step.id)
                        .map((s, i) => ({ ...s, number: i + 1 })),
                    },
                  })
                }
              >
                Удалить
              </button>
            </div>
            <div>
              <label className="label">Номер</label>
              <input
                type="number"
                className="field max-w-[100px]"
                value={step.number}
                onChange={(e) =>
                  setContent({
                    ...content,
                    depositSteps: {
                      ...section,
                      steps: section.steps.map((s) =>
                        s.id === step.id
                          ? { ...s, number: Number(e.target.value) || 1 }
                          : s
                      ),
                    },
                  })
                }
              />
            </div>
            <div>
              <label className="label">Текст</label>
              <textarea
                className="field min-h-[80px]"
                value={step.text}
                onChange={(e) =>
                  setContent({
                    ...content,
                    depositSteps: {
                      ...section,
                      steps: section.steps.map((s) =>
                        s.id === step.id ? { ...s, text: e.target.value } : s
                      ),
                    },
                  })
                }
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
