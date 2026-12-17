import { Outlet, Routes, Route } from 'react-router-dom'
import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import TasksPage from './pages/TasksPage/TasksPage.jsx'
import ProjectsPage from './pages/ProjectsPage/ProjectsPage.jsx'
import StatsPage from './pages/StatsPage/StatsPage.jsx'
import TaskDetailPage from './pages/TaskDetailPage/TaskDetailPage.jsx'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage.jsx'

function Layout() {
  return (
    <>
      <Header />
      <main className="container">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<TasksPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/stats" element={<StatsPage />} />
        <Route path="/tasks/:id" element={<TaskDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
