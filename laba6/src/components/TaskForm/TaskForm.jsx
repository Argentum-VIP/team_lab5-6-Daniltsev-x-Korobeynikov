import { useState } from 'react'
import { LABELS, CUSTOM_LABEL } from '../../api/jsonplaceholder.js'
import s from './TaskForm.module.css'

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [label, setLabel] = useState(LABELS[0])
  const [custom, setCustom] = useState('')

  const isCustom = label === CUSTOM_LABEL

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    const finalLabel = isCustom ? custom.trim() : label
    if (!finalLabel) return
    onAdd(trimmed, finalLabel)
    setTitle('')
    setCustom('')
    setLabel(LABELS[0])
  }

  return (
    <form className={s.form} onSubmit={handleSubmit}>
      <input
        className={s.input}
        type="text"
        placeholder="Новая задача…"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        aria-label="Название задачи"
      />
      <div className={s.labelGroup}>
        <select
          className={s.select}
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          aria-label="Метка"
        >
          {LABELS.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
          <option value={CUSTOM_LABEL}>Свой тип…</option>
        </select>
        {isCustom && (
          <input
            className={s.select}
            type="text"
            placeholder="Свой тип задачи…"
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
            aria-label="Свой тип задачи"
          />
        )}
      </div>
      <button className={s.button} type="submit">
        Добавить
      </button>
    </form>
  )
}
