import s from './BarChart.module.css'

export default function BarChart({ data }) {
  const max = Math.max(1, ...data.map((d) => d.value))

  return (
    <ul className={s.chart}>
      {data.map((d) => (
        <li key={d.label} className={s.row}>
          <span className={s.name}>{d.label}</span>
          <div className={s.track}>
            <div
              className={s.fill}
              style={{ width: `${Math.round((d.value / max) * 100)}%` }}
            />
          </div>
          <span className={s.count}>{d.value}</span>
        </li>
      ))}
    </ul>
  )
}
