import s from './FilterBar.module.css'

const filters = [
  { value: 'all', label: 'Все' },
  { value: 'active', label: 'Активные' },
  { value: 'done', label: 'Выполненные' },
]

export default function FilterBar({
  filter,
  onFilterChange,
  search,
  onSearchChange,
}) {
  return (
    <div className={s.bar}>
      <div className={s.buttons}>
        {filters.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className={`${s.button} ${filter === value ? s.active : ''}`}
            onClick={() => onFilterChange(value)}
          >
            {label}
          </button>
        ))}
      </div>
      <input
        className={s.search}
        type="search"
        placeholder="Поиск…"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Поиск задач"
      />
    </div>
  )
}
