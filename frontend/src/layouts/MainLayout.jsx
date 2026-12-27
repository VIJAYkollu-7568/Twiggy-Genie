import { Outlet } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import Topbar from '../components/layout/Topbar'
import MobileNav from '../components/layout/MobileNav'

/**
 * App shell: fixed sidebar (desktop), sticky top bar, scrollable content,
 * bottom tab bar (mobile). Route pages render via <Outlet />.
 */
export default function MainLayout() {
  return (
    <div className="min-h-screen bg-light text-dark">
      <Sidebar />
      <div className="flex min-h-screen flex-col lg:pl-64">
        <Topbar />
        <main className="flex-1 pb-20 lg:pb-0">
          <Outlet />
        </main>
      </div>
      <MobileNav />
    </div>
  )
}
