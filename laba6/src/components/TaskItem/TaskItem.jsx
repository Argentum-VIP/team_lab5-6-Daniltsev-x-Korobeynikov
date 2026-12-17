import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LABELS, CUSTOM_LABEL } from '../../api/jsonplaceholder.js'
import s from './TaskItem.module.css'

export default function TaskItem({ task, onToggle, onDelete, onLabelChange }) {
  const [customMode, setCustomMode] = useState(false)
  const [customValue, setCustomValue] = useState('')

  const options = LABELS.includes(task.label)
    ? LABELS
    : [task.label, ...LABELS]

  const applyCustom = () => {
    const trimmed = customValue.trim()
    if (trimmed) onLabelChange(task.id, trimmed)
    setCustomMode(false)
    setCustomValue('')
  }

  const handleSelect = (e) => {
    const value = e.target.value
    if (value === CUSTOM_LABEL) {
      setCustomMode(true)
      setCustomValue('')
      return
    }
    onLabelChange(task.id, value)
  }

  return (
    <li className={`${s.item} ${task.done ? s.done : ''}`}>
      <label className={s.check}>
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task.id)}
        />
        <span className={s.title}>{task.title}</span>
      </label>

      {customMode ? (
        <input
          className={s.customInput}
          type="text"
          placeholder="Свой тип…"
          value={customValue}
          onChange={(e) => setCustomValue(e.target.value)}
          onBlur={applyCustom}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              applyCustom()
            }
            if (e.key === 'Escape') {
              setCustomMode(false)
              setCustomValue('')
            }
          }}
          autoFocus
          aria-label="Свой тип задачи"
        />
      ) : (
        <select
          className={s.labelSelect}
          value={task.label}
          onChange={handleSelect}
          aria-label="Изменить тип задачи"
        >
          {options.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
          <option value={CUSTOM_LABEL}>Свой тип…</option>
        </select>
      )}

      <div className={s.actions}>
        <Link className={s.detail} to={`/tasks/${task.id}`}>
          Подробнее
        </Link>
        <button
          type="button"
          className={s.delete}
          onClick={() => onDelete(task.id)}
          aria-label="Удалить задачу"
        >
          ✕
        </button>
      </div>
    </li>
  )
}
