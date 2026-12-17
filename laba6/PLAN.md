# PLAN.md — ToDoBunny (лаб. 6)

Актуальный план и описание проекта. Обновляется при доработках.

## Критерии задания

1. React-приложение, не менее 3 страниц, с использованием API.
2. Минимум на 1 странице информация получается `fetch`-запросом к API.
3. Стили — в отдельных модулях (CSS Modules).
4. Страницы разбиты на отдельные компоненты (Header, Footer и т.д.).
5. Адаптация под мобильные устройства.

## Стек

- Vite + React (JavaScript) + React Router
- Единственная runtime-зависимость сверх шаблона: `react-router-dom`
- API: [JSONPlaceholder](https://jsonplaceholder.typicode.com) (`/todos`, `/users`)
- Без UI-фреймворков, chart-библиотек, TypeScript

## Запуск

```powershell
npm install
npm run dev      # http://localhost:5173
npm run build    # production-сборка в dist/
npm run lint     # oxlint
```

## Структура проекта

```
src/
├── main.jsx                      # BrowserRouter + TasksProvider + global.css
├── App.jsx                       # Layout (Header + Outlet + Footer) + Routes
├── global.css                    # сброс/база/контейнер (.container, .page)
├── api/jsonplaceholder.js        # fetchTasks(), fetchUsers(), LABELS, CUSTOM_LABEL
├── context/TasksContext.jsx      # TasksProvider + useTasks() — единый источник задач
├── components/
│   ├── Header/                   # логотип ToDoBunny + NavLink-навигация + бургер
│   ├── Footer/                   # «ToDoBunny»
│   ├── TaskItem/                 # чекбокс, select смены типа, удаление, «Подробнее»
│   ├── TaskForm/                 # добавление задачи (+ «Свой тип…»)
│   ├── FilterBar/                # Все/Активные/Выполненные + поиск
│   ├── StatCard/                 # карточка-число для статистики
│   └── BarChart/                 # CSS-столбцы (без библиотек)
└── pages/
    ├── TasksPage/                # главная: список, форма, фильтры
    ├── ProjectsPage/             # метки + fetch /users (карточки участников)
    ├── StatsPage/                # StatCard + прогресс-бар + BarChart по меткам
    ├── TaskDetailPage/           # /tasks/:id — детали задачи
    └── NotFoundPage/             # 404
```

## Маршруты

| Путь | Страница |
|---|---|
| `/` | Задачи |
| `/projects` | Проекты и метки |
| `/stats` | Статистика |
| `/tasks/:id` | Детали задачи |
| `*` | 404 |

## Слой данных

- **API** (`src/api/jsonplaceholder.js`), только GET:
  - `fetchTasks()` → `GET /todos` (первые 20), маппинг: `completed → done`,
    `label` — циклически из `LABELS = ['Учёба', 'Личное', 'Спорт']`.
  - `fetchUsers()` → `GET /users` для страницы «Проекты».
- **Состояние — React Context** (`TasksContext`):
  - `tasks`, `loading`, `error`; операции `addTask`, `toggleTask`, `removeTask`, `updateLabel`.
  - Фильтр/поиск — локальный state `TasksPage`.
- **Пersistence (localStorage)**:
  - Ключ `todobunny-tasks`. Состояние инициализируется из localStorage;
    если сохранений нет — первый запуск грузит задачи из API.
  - Каждое изменение задач записывается в localStorage (эффект при `tasks`/`loading`).
  - Мутации (add/toggle/delete/updateLabel) локальные — JSONPlaceholder не сохраняет состояние.

## Типы задач (метки)

- Предлагаемые: `Учёба`, `Личное`, `Спорт` («Лабораторные» убраны).
- В форме добавления и в строке каждой задачи есть option **«Свой тип…»**:
  - Форма: появляется поле ввода, значение применяется при добавлении.
  - Строка задачи: select переключается на ввод; Enter/blur применяет, Esc отменяет.
  - Свой тип попадает в select задачи и в статистику (диаграмма строится
    по фактическим типам из задач: `new Set(tasks.map(t => t.label))`).

## Адаптивность

- Mobile-first, брейкпоинты `640px` и `1024px`.
- ≤1023px: бургер-меню в Header (`useState`), nav раскрывается вертикально.
- ≥1024px: горизонтальная навигация, бургер скрыт.
- Тач-таргеты `min-height: 44px`, сетки через `auto-fit/minmax`.

## Доработки (выполнены сверх исходного плана)

1. Переименование «Планер задач» → **ToDoBunny** (title, Header, Footer).
2. Сохранение задач в **localStorage** при любом изменении.
3. Подвал — только «ToDoBunny» (пометка про лабораторную убрана).
4. **Смена типа** у существующих задач (select в `TaskItem`).
5. Убран тип «Лабораторные», добавлен **«Свой тип…»** (форма + редактирование).

## Чеклист верификации

| Критерий | Проверка |
|---|---|
| React + API + ≥3 стр. | `npm run dev`, все маршруты открываются |
| fetch с API | Network: `jsonplaceholder.typicode.com/todos` и `/users` |
| CSS Modules | классы вида `TasksPage_tasks__abc12`; каждый компонент импортирует `.module.css` |
| Компоненты | `Header`/`Footer` в `src/components/`, страницы в `src/pages/` |
| Адаптив | 375×667: бургер работает, нет горизонтального скролла; 1280px — десктоп |
| Persistence | добавить задачу → перезагрузить → задача на месте; смена типа тоже сохраняется |
| Сборка | `npm run build` без ошибок; `npm run lint` — только warning про fast-refresh в контексте |
