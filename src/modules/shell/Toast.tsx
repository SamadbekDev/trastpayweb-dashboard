"use client";

type ToastProps = {
  message: string;
  onClose?: () => void;
};

/** Floating success toast — fixed bottom-right. */
export function Toast({ message, onClose }: ToastProps) {
  return (
    <div
      role="status"
      className="fixed bottom-6 right-6 z-50 flex max-w-sm items-start gap-3 rounded-xl border border-emerald-200 bg-white px-4 py-3 shadow-lg dark:border-emerald-800 dark:bg-slate-900"
    >
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          aria-hidden
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </span>
      <p className="flex-1 text-sm font-medium text-slate-800 dark:text-slate-100">
        {message}
      </p>
      {onClose ? (
        <button
          type="button"
          className="shrink-0 text-slate-400 transition hover:text-slate-600 dark:hover:text-slate-200"
          onClick={onClose}
          aria-label="Закрыть"
        >
          ×
        </button>
      ) : null}
    </div>
  );
}
