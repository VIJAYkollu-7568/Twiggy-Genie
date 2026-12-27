import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Bell,
  ChevronDown,
  Search,
  ShoppingBag,
  Sparkles,
} from 'lucide-react'
import { Logo } from './Sidebar'
import { quickSearches } from '../../data/mockData'

export default function Topbar() {
  const [query, setQuery] = useState('')

  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white/85 backdrop-blur">
      <div className="flex h-16 items-center gap-3 px-4 sm:gap-4 sm:px-6 lg:px-8">
        <div className="lg:hidden">
          <Logo compact />
        </div>

        <div className="relative hidden flex-1 max-w-md sm:block">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search restaurants, cuisines, dishes…"
            aria-label="Search food"
            className="w-full rounded-md border border-neutral-200 bg-light py-2.5 pl-9 pr-3 text-sm text-dark placeholder:text-neutral-400 transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <Link
            to="/genie"
            className="hidden items-center gap-1.5 rounded-md bg-primary/10 px-3 py-2 text-sm font-semibold text-primary-dark transition-colors duration-200 hover:bg-primary/20 md:inline-flex"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Ask Genie
          </Link>

          <Link
            to="/cart"
            aria-label="Cart"
            className="relative flex h-9 w-9 items-center justify-center rounded-md text-neutral-500 transition-colors duration-200 hover:bg-light-soft hover:text-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
              2
            </span>
          </Link>

          <button
            type="button"
            aria-label="Notifications"
            className="relative flex h-9 w-9 items-center justify-center rounded-md text-neutral-500 transition-colors duration-200 hover:bg-light-soft hover:text-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Bell className="h-5 w-5" aria-hidden="true" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary" />
          </button>

          <Link
            to="/profile"
            className="flex items-center gap-2 rounded-md border border-neutral-200 py-1 pl-1 pr-2 transition-colors duration-200 hover:bg-light-soft sm:pr-3"
            aria-label="Open profile"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-xs font-bold text-white">
              VJ
            </span>
            <span className="hidden text-left sm:block">
              <span className="block text-sm font-semibold leading-tight text-dark">
                Vijay
              </span>
              <span className="block text-xs leading-tight text-neutral-500">
                Customer
              </span>
            </span>
            <ChevronDown
              className="hidden h-4 w-4 text-neutral-400 sm:block"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto border-t border-neutral-100 px-4 py-2 sm:hidden">
        {quickSearches.map((item) => (
          <Link
            key={item}
            to="/explore"
            className="shrink-0 rounded-sm bg-light-soft px-3 py-1 text-xs font-medium text-neutral-600 transition-colors duration-200 hover:text-primary"
          >
            {item}
          </Link>
        ))}
      </div>
    </header>
  )
}
