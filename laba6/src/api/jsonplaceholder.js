const BASE = 'https://jsonplaceholder.typicode.com'

export const LABELS = ['Учёба', 'Личное', 'Спорт']
export const CUSTOM_LABEL = '__custom__'

async function get(path) {
  const res = await fetch(`${BASE}${path}`)
  if (!res.ok) throw new Error(`Ошибка API: ${res.status}`)
  return res.json()
}

export async function fetchTasks() {
  const todos = await get('/todos')
  return todos.slice(0, 20).map((t) => ({
    id: t.id,
    title: t.title,
    done: t.completed,
    label: LABELS[t.id % LABELS.length],
    source: 'api',
  }))
}

export async function fetchUsers() {
  const users = await get('/users')
  return users.map((u) => ({
    id: u.id,
    name: u.name,
    email: u.email,
    city: u.address?.city ?? '—',
    company: u.company?.name ?? '—',
  }))
}
