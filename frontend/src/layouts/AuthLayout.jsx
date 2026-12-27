import { Outlet } from 'react-router-dom'
import { Logo } from '../components/layout/Sidebar'

/** Minimal shell for auth screens: no sidebar, top bar, or mobile tabs. */
export default function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-light text-dark">
      <header className="border-b border-neutral-200 bg-white">
        <div className="container-page flex h-16 items-center">
          <Logo />
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6">
        <Outlet />
      </main>
      <footer className="border-t border-neutral-200 bg-white py-5 text-center text-xs text-neutral-500">
        © 2026 Twiggy Genie — frontend phase, mock data only.
      </footer>
    </div>
  )
}
