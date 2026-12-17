import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import s from './Header.module.css'

const links = [
  { to: '/', label: 'Задачи' },
  { to: '/projects', label: 'Проекты' },
  { to: '/stats', label: 'Статистика' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className={s.header}>
      <div className={`container ${s.inner}`}>
        <span className={s.logo}>ToDoBunny</span>
        <button
          type="button"
          className={s.burger}
          aria-label="Меню"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
        <nav className={`${s.nav} ${menuOpen ? s.open : ''}`}>
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                isActive ? `${s.link} ${s.active}` : s.link
              }
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
