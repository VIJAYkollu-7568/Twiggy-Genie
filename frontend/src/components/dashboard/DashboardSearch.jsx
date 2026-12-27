import { Search, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { quickSearches } from '../../data/mockData'

/** Hero band for the dashboard: greeting, food search, quick chips. */
export default function DashboardSearch({ name, query, onQueryChange }) {
  const hour = new Date().getHours()
  const greeting =
    hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <section className="relative overflow-hidden rounded-2xl bg-dark px-6 py-8 sm:px-10 sm:py-10">
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-secondary/25 blur-3xl" />

      <div className="relative">
        <span className="inline-flex items-center gap-2 rounded-sm bg-white/10 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/20">
          <Sparkles className="h-3.5 w-3.5 text-primary-light" aria-hidden="true" />
          Your personalized food dashboard
        </span>
        <h1 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
          {greeting}, {name.split(' ')[0]} — what are we eating today?
        </h1>
        <p className="mt-2 max-w-xl text-sm text-neutral-300">
          Search thousands of dishes, or let the Genie pick based on your
          diet, allergens, and budget.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Search biryani, sushi, ramen…"
              aria-label="Search food"
              className="w-full rounded-md border border-white/20 bg-white/95 py-3 pl-10 pr-3 text-sm text-dark placeholder:text-neutral-400 shadow-lg focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>
          <Link to="/genie" className="btn-primary sm:w-auto">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Ask the Genie
          </Link>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {quickSearches.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => onQueryChange(item)}
              className="rounded-sm bg-white/10 px-2.5 py-1 text-xs font-medium text-neutral-100 ring-1 ring-white/15 transition-colors duration-200 hover:bg-primary/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-light"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
