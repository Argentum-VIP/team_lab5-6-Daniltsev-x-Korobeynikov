import { useEffect, useState } from 'react'
import { fetchUsers, LABELS } from '../../api/jsonplaceholder.js'
import s from './ProjectsPage.module.css'

export default function ProjectsPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    fetchUsers()
      .then((data) => {
        if (!cancelled) setUsers(data)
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
  }, [])

  return (
    <div className="page">
      <h1 className="page-title">Проекты и метки</h1>

      <section className={s.section}>
        <h2 className={s.subtitle}>Метки задач</h2>
        <ul className={s.labels}>
          {LABELS.map((l) => (
            <li key={l} className={s.label}>
              {l}
            </li>
          ))}
        </ul>
      </section>

      <section className={s.section}>
        <h2 className={s.subtitle}>Участники (загружено через fetch)</h2>
        {loading && <p className={s.status}>Загрузка…</p>}
        {error && <p className={`${s.status} ${s.error}`}>Ошибка: {error}</p>}
        <ul className={s.grid}>
          {users.map((u) => (
            <li key={u.id} className={s.card}>
              <h3 className={s.name}>{u.name}</h3>
              <p className={s.meta}>{u.company}</p>
              <p className={s.meta}>{u.city}</p>
              <a className={s.email} href={`mailto:${u.email}`}>
                {u.email}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
