import { useTasks } from '../../context/TasksContext.jsx'
import StatCard from '../../components/StatCard/StatCard.jsx'
import BarChart from '../../components/BarChart/BarChart.jsx'
import s from './StatsPage.module.css'

export default function StatsPage() {
  const { tasks } = useTasks()

  const total = tasks.length
  const done = tasks.filter((t) => t.done).length
  const active = total - done
  const percent = total ? Math.round((done / total) * 100) : 0

  const labels = [...new Set(tasks.map((t) => t.label))]
  const byLabel = labels.map((label) => ({
    label,
    value: tasks.filter((t) => t.label === label && t.done).length,
  }))

  return (
    <div className="page">
      <h1 className="page-title">Статистика</h1>

      <div className={s.cards}>
        <StatCard label="Всего задач" value={total} />
        <StatCard label="Выполнено" value={done} />
        <StatCard label="В процессе" value={active} />
        <StatCard label="Прогресс" value={percent} suffix="%" />
      </div>

      <section className={s.section}>
        <h2 className={s.subtitle}>Общий прогресс</h2>
        <div className={s.track}>
          <div className={s.fill} style={{ width: `${percent}%` }} />
        </div>
      </section>

      <section className={s.section}>
        <h2 className={s.subtitle}>Выполнено по меткам</h2>
        <BarChart data={byLabel} />
      </section>
    </div>
  )
}
