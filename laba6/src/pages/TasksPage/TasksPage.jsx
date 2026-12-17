import { useMemo, useState } from 'react'
import { useTasks } from '../../context/TasksContext.jsx'
import TaskForm from '../../components/TaskForm/TaskForm.jsx'
import FilterBar from '../../components/FilterBar/FilterBar.jsx'
import TaskItem from '../../components/TaskItem/TaskItem.jsx'
import s from './TasksPage.module.css'

export default function TasksPage() {
  const { tasks, loading, error, addTask, toggleTask, removeTask, updateLabel } = useTasks()
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase()
    return tasks.filter((t) => {
      if (filter === 'active' && t.done) return false
      if (filter === 'done' && !t.done) return false
      if (q && !t.title.toLowerCase().includes(q)) return false
      return true
    })
  }, [tasks, filter, search])

  if (loading) return <p className={s.status}>Загрузка задач…</p>
  if (error) return <p className={`${s.status} ${s.error}`}>Не удалось загрузить задачи: {error}</p>

  return (
    <div className="page">
      <h1 className="page-title">Задачи</h1>
      <TaskForm onAdd={addTask} />
      <FilterBar
        filter={filter}
        onFilterChange={setFilter}
        search={search}
        onSearchChange={setSearch}
      />
      {visible.length === 0 ? (
        <p className={s.status}>Нет задач по выбранному фильтру.</p>
      ) : (
        <ul className={s.list}>
          {visible.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onDelete={removeTask}
              onLabelChange={updateLabel}
            />
          ))}
        </ul>
      )}
    </div>
  )
}
