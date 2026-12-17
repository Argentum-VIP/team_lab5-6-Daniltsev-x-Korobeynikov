import { createContext, useContext, useEffect, useState } from 'react'
import { fetchTasks } from '../api/jsonplaceholder.js'

const TasksContext = createContext(null)
const STORAGE_KEY = 'todobunny-tasks'

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed
    }
  } catch {
    // повреждённые данные — загрузим заново из API
  }
  return null
}

export function TasksProvider({ children }) {
  const [tasks, setTasks] = useState(() => loadSaved() ?? [])
  const [needsFetch] = useState(() => loadSaved() === null)
  const [loading, setLoading] = useState(needsFetch)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!needsFetch) return
    let cancelled = false
    fetchTasks()
      .then((data) => {
        if (!cancelled) setTasks(data)
      })
      .catch((err) => {
        if (!cancelled) setError(err.message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [needsFetch])

  useEffect(() => {
    if (loading) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch {
      // localStorage недоступен — работаем без сохранения
    }
  }, [tasks, loading])

  const addTask = (title, label) =>
    setTasks((prev) => [
      { id: Date.now(), title, done: false, label, source: 'local' },
      ...prev,
    ])

  const toggleTask = (id) =>
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    )

  const removeTask = (id) =>
    setTasks((prev) => prev.filter((t) => t.id !== id))

  const updateLabel = (id, label) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, label } : t)))

  return (
    <TasksContext.Provider
      value={{
        tasks,
        loading,
        error,
        addTask,
        toggleTask,
        removeTask,
        updateLabel,
      }}
    >
      {children}
    </TasksContext.Provider>
  )
}

export function useTasks() {
  const ctx = useContext(TasksContext)
  if (!ctx) throw new Error('useTasks должен использоваться внутри TasksProvider')
  return ctx
}
