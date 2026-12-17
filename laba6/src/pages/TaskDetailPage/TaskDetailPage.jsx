import { Link, useParams } from 'react-router-dom'
import { useTasks } from '../../context/TasksContext.jsx'
import NotFoundPage from '../NotFoundPage/NotFoundPage.jsx'
import s from './TaskDetailPage.module.css'

export default function TaskDetailPage() {
  const { id } = useParams()
  const { tasks, toggleTask } = useTasks()
  const task = tasks.find((t) => String(t.id) === id)

  if (!task) return <NotFoundPage />

  return (
    <div className="page">
      <h1 className="page-title">Задача</h1>
      <article className={s.card}>
        <h2 className={s.title}>{task.title}</h2>
        <p className={s.meta}>
          Метка: <strong>{task.label}</strong>
        </p>
        <p className={s.meta}>
          Статус:{' '}
          <strong className={task.done ? s.done : s.active}>
            {task.done ? 'выполнена' : 'в процессе'}
          </strong>
        </p>
        <p className={s.meta}>
          Источник: {task.source === 'api' ? 'получено из API' : 'добавлено локально'}
        </p>
        <div className={s.actions}>
          <button
            type="button"
            className={s.toggle}
            onClick={() => toggleTask(task.id)}
          >
            {task.done ? 'Отметить невыполненной' : 'Отметить выполненной'}
          </button>
          <Link className={s.back} to="/">
            ← К списку
          </Link>
        </div>
      </article>
    </div>
  )
}
