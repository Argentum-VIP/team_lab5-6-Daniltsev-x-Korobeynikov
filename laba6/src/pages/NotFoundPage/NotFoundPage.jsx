import { Link } from 'react-router-dom'
import s from './NotFoundPage.module.css'

export default function NotFoundPage() {
  return (
    <div className={`page ${s.wrap}`}>
      <h1 className="page-title">404</h1>
      <p className={s.text}>Страница не найдена.</p>
      <Link className={s.link} to="/">
        Вернуться к задачам
      </Link>
    </div>
  )
}
