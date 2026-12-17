import s from './StatCard.module.css'

export default function StatCard({ label, value, suffix = '' }) {
  return (
    <div className={s.card}>
      <span className={s.value}>
        {value}
        {suffix}
      </span>
      <span className={s.label}>{label}</span>
    </div>
  )
}
