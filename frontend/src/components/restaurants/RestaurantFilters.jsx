import { Bike, RotateCcw, Search, Star, UtensilsCrossed, Wallet } from 'lucide-react'

const selectClass =
  'w-full appearance-none rounded-md border border-neutral-200 bg-light px-3 py-2 text-sm text-dark transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30'

function FilterLabel({ icon: Icon, children }) {
  return (
    <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-neutral-400">
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {children}
    </span>
  )
}

/**
 * Combined client-side restaurant filters. All inputs are controlled;
 * the parent applies them together and provides onClear.
 */
export default function RestaurantFilters({
  filters,
  onChange,
  onClear,
  cuisineOptions,
  resultCount,
}) {
  const set = (key) => (event) =>
    onChange({ ...filters, [key]: event.target.value })

  return (
    <div className="card sticky top-20 space-y-4">
      <div>
        <label htmlFor="restaurant-search" className="sr-only">
          Search restaurants by name
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
            aria-hidden="true"
          />
          <input
            id="restaurant-search"
            type="search"
            value={filters.search}
            onChange={set('search')}
            placeholder="Search restaurants…"
            className="w-full rounded-md border border-neutral-200 bg-light py-2.5 pl-9 pr-3 text-sm placeholder:text-neutral-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      </div>

      <div>
        <FilterLabel icon={UtensilsCrossed}>Cuisine</FilterLabel>
        <select value={filters.cuisine} onChange={set('cuisine')} className={selectClass}>
          <option value="">All cuisines</option>
          {cuisineOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <FilterLabel icon={Star}>Rating</FilterLabel>
        <select value={filters.rating} onChange={set('rating')} className={selectClass}>
          <option value="">Any rating</option>
          <option value="4.0">4.0 & above</option>
          <option value="4.5">4.5 & above</option>
          <option value="4.8">4.8 & above</option>
        </select>
      </div>

      <div>
        <FilterLabel icon={Wallet}>Price range</FilterLabel>
        <select value={filters.price} onChange={set('price')} className={selectClass}>
          <option value="">Any price</option>
          <option value="₹">₹ — budget</option>
          <option value="₹₹">₹₹ — mid</option>
          <option value="₹₹₹">₹₹₹ — premium</option>
        </select>
      </div>

      <div>
        <FilterLabel icon={Bike}>Delivery ETA</FilterLabel>
        <select value={filters.eta} onChange={set('eta')} className={selectClass}>
          <option value="">Any ETA</option>
          <option value="25">Up to ~25 min</option>
          <option value="30">Up to ~30 min</option>
          <option value="40">Up to ~40 min</option>
        </select>
      </div>

      <label className="flex cursor-pointer items-center gap-2 rounded-md bg-secondary/10 px-3 py-2.5 text-sm font-medium text-secondary-dark">
        <input
          type="checkbox"
          checked={filters.vegOnly}
          onChange={(event) =>
            onChange({ ...filters, vegOnly: event.target.checked })
          }
          className="h-4 w-4 accent-secondary"
        />
        Vegetarian food available
      </label>

      <div className="flex items-center justify-between border-t border-neutral-100 pt-4">
        <span className="text-xs font-medium text-neutral-500">
          {resultCount} restaurant{resultCount === 1 ? '' : 's'} match
        </span>
        <button type="button" onClick={onClear} className="btn-primary px-3 py-2 text-xs">
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Clear filters
        </button>
      </div>
    </div>
  )
}
