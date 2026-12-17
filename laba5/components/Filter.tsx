"use client";

export type TaskFilter = {
  showCompleted: boolean;
  showIncomplete: boolean;
};

export default function Filter({
  value,
  onChange,
}: {
  value: TaskFilter;
  onChange: (value: TaskFilter) => void;
}) {
  return (
    <div className="mb-4 flex flex-wrap gap-x-6 gap-y-2 rounded-lg border border-zinc-200 bg-white px-4 py-3 dark:border-zinc-700 dark:bg-black">
      <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-900 dark:text-zinc-100">
        <input
          type="checkbox"
          checked={value.showCompleted}
          onChange={(e) =>
            onChange({ ...value, showCompleted: e.target.checked })
          }
          className="size-4 accent-emerald-600"
        />
        Показать выполненные задачи
      </label>
      <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-900 dark:text-zinc-100">
        <input
          type="checkbox"
          checked={value.showIncomplete}
          onChange={(e) =>
            onChange({ ...value, showIncomplete: e.target.checked })
          }
          className="size-4 accent-amber-600"
        />
        Показать невыполненные задачи
      </label>
    </div>
  );
}
