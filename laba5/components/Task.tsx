import { useState } from "react";

export type Task = {
  id: number;
  title: string;
  completed: boolean;
};

export function TaskItem({
  task,
  onToggle,
  onDelete,
  onEdit,
}: {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number) => void;
}) {
  return (
    <li
      className={`flex items-center gap-3 rounded-lg border px-4 py-3 transition-colors ${
        task.completed
          ? "border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/40"
          : "border-zinc-200 bg-white dark:border-zinc-700 dark:bg-black"
      }`}
    >
      <label className="flex flex-1 cursor-pointer items-center gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          aria-label={`Отметить «${task.title}» выполненной`}
          className="size-4 shrink-0 accent-emerald-600"
        />
        <span
          className={`text-sm ${
            task.completed
              ? "text-emerald-700 line-through dark:text-emerald-400"
              : "text-zinc-900 dark:text-zinc-100"
          }`}
        >
          {task.title}
        </span>
      </label>
      <span
        className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${
          task.completed
            ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300"
            : "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400"
        }`}
      >
        {task.completed ? "Выполнено" : "В процессе"}
      </span>
      <button
        type="button"
        onClick={() => onEdit(task.id)}
        aria-label={`Редактировать «${task.title}»`}
        className="shrink-0 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:border-zinc-400 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-zinc-500 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
      >
        Редактировать
      </button>
      <button
        type="button"
        onClick={() => onDelete(task.id)}
        aria-label={`Удалить «${task.title}»`}
        className="shrink-0 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-red-900 dark:hover:bg-red-950/40 dark:hover:text-red-400"
      >
        Удалить
      </button>
    </li>
  );
}

export function TaskEditor({
  task,
  onSave,
  onCancel,
}: {
  task: Task;
  onSave: (id: number, title: string) => void;
  onCancel: () => void;
}) {
  const [draft, setDraft] = useState(task.title);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    onSave(task.id, trimmed);
  }

  return (
    <li
      className={`flex items-center gap-3 rounded-lg border px-4 py-3 ${
        task.completed
          ? "border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/40"
          : "border-zinc-200 bg-white dark:border-zinc-700 dark:bg-black"
      }`}
    >
      <form onSubmit={handleSubmit} className="flex flex-1 items-center gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          aria-label="Новое название задачи"
          autoFocus
          className="flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-400 dark:border-zinc-700 dark:bg-black dark:text-zinc-100 dark:focus:border-zinc-500"
        />
        <button
          type="submit"
          className="shrink-0 rounded-lg bg-zinc-900 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          Сохранить
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="shrink-0 rounded-lg border border-zinc-200 px-3 py-2 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-900"
        >
          Отмена
        </button>
      </form>
    </li>
  );
}
