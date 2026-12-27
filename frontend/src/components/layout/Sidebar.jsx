import { Link, NavLink } from 'react-router-dom'
import {
  ClipboardList,
  Compass,
  Home,
  LayoutDashboard,
  ShoppingBag,
  Sparkles,
  UserRound,
  UtensilsCrossed,
} from 'lucide-react'

const navItems = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/explore', label: 'Explore', icon: Compass },
  { to: '/genie', label: 'AI Genie', icon: Sparkles },
  { to: '/cart', label: 'Cart', icon: ShoppingBag },
  { to: '/orders', label: 'Orders', icon: ClipboardList },
  { to: '/profile', label: 'Profile', icon: UserRound },
]

export function Logo({ compact = false }) {
  return (
    <Link
      to="/"
      className="flex items-center gap-2.5"
      aria-label="Twiggy Genie home"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-white shadow-sm">
        <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
      </span>
      {!compact && (
        <span className="text-lg font-bold tracking-tight text-dark">
          Twiggy <span className="text-primary">Genie</span>
        </span>
      )}
    </Link>
  )
}

export default function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-neutral-200 bg-white lg:flex">
      <div className="flex h-16 items-center border-b border-neutral-200 px-5">
        <Logo />
      </div>

      <nav
        className="flex-1 space-y-1 overflow-y-auto px-3 py-4"
        aria-label="Primary"
      >
        <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
          Menu
        </p>
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `group flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                isActive
                  ? 'bg-primary/10 text-primary-dark'
                  : 'text-neutral-600 hover:bg-primary/10 hover:text-primary-dark'
              }`
            }
          >
            <span className="flex h-5 w-5 items-center justify-center">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-neutral-200 p-4">
        <div className="rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 p-4">
          <p className="text-sm font-semibold text-dark">Genie is warming up</p>
          <p className="mt-1 text-xs leading-relaxed text-neutral-600">
            Your AI ordering assistant arrives with the next phase.
          </p>
        </div>
      </div>
    </aside>
  )
}
