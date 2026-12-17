"use client";

import { useEffect, useState } from "react";
import AddTaskForm from "./AddTaskForm";
import Filter, { type TaskFilter } from "./Filter";
import {
  TaskEditor,
  TaskItem as Task,
  type Task as TaskData,
} from "./Task";

const STORAGE_KEY = "lab5.tasks";

const initialTasks: TaskData[] = [
  { id: 1, title: "Изучить основы React", completed: true },
  { id: 2, title: "Создать компонент TaskList", completed: true },
  { id: 3, title: "Отобразить список задач на странице", completed: false },
  { id: 4, title: "Оформить список с помощью Tailwind CSS", completed: false },
  { id: 5, title: "Проверить приложение в браузере", completed: false },
];

export default function TaskList() {
  const [tasks, setTasks] = useState<TaskData[]>(initialTasks);
  const [filter, setFilter] = useState<TaskFilter>({
    showCompleted: true,
    showIncomplete: true,
  });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // Гидрация после SSR: сервер всегда рендерит initialTasks,
        // состояние поднимается здесь, чтобы не вызвать mismatch.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (Array.isArray(parsed)) setTasks(parsed);
      } catch {
        // повреждённые данные — оставляем список по умолчанию
      }
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks, hydrated]);

  function addTask(title: string) {
    setTasks((prev) => [
      ...prev,
      { id: Math.max(0, ...prev.map((t) => t.id)) + 1, title, completed: false },
    ]);
  }

  function toggleTask(id: number) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  }

  function deleteTask(id: number) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function saveTask(id: number, title: string) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, title } : t)),
    );
    setEditingId(null);
  }

  const visibleTasks = tasks.filter(
    (t) =>
      (t.completed && filter.showCompleted) ||
      (!t.completed && filter.showIncomplete),
  );

  return (
    <section className="w-full max-w-xl">
      <h1 className="mb-4 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        Список задач
      </h1>
      <AddTaskForm onAdd={addTask} />
      <Filter value={filter} onChange={setFilter} />
      <ul className="flex flex-col gap-2">
        {visibleTasks.map((task) =>
          editingId === task.id ? (
            <TaskEditor
              key={task.id}
              task={task}
              onSave={saveTask}
              onCancel={() => setEditingId(null)}
            />
          ) : (
            <Task
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onEdit={setEditingId}
            />
          ),
        )}
      </ul>
      {visibleTasks.length === 0 && (
        <p className="py-4 text-center text-sm text-zinc-500 dark:text-zinc-400">
          Нет задач, соответствующих фильтру
        </p>
      )}
    </section>
  );
}
