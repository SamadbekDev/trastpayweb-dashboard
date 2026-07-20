"use client";

type Item = { id: string; label: string };

type Props = {
  items: Item[];
  activeId?: string;
  onSelect?: (id: string) => void;
  onChangeLabel: (id: string, label: string) => void;
  onAdd: () => void;
  onRemove: (id: string) => void;
  addLabel?: string;
};

export function TabManager({
  items,
  activeId,
  onSelect,
  onChangeLabel,
  onAdd,
  onRemove,
  addLabel = "Добавить таб",
}: Props) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-800">Табы</h3>
        <button type="button" className="btn-secondary" onClick={onAdd}>
          + {addLabel}
        </button>
      </div>
      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item.id}
            className={`flex items-center gap-2 rounded-lg border p-2 ${
              activeId === item.id
                ? "border-brand-blue bg-blue-50"
                : "border-slate-200 bg-white"
            }`}
          >
            {onSelect ? (
              <button
                type="button"
                className="rounded px-2 py-1 text-xs font-medium text-brand-blue hover:bg-blue-100"
                onClick={() => onSelect(item.id)}
              >
                Открыть
              </button>
            ) : null}
            <input
              className="field"
              value={item.label}
              onChange={(e) => onChangeLabel(item.id, e.target.value)}
            />
            <button
              type="button"
              className="btn-danger shrink-0"
              onClick={() => onRemove(item.id)}
              disabled={items.length <= 1}
            >
              Удалить
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
