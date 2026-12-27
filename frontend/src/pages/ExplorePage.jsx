import { useMemo, useState } from 'react'
import { SearchX } from 'lucide-react'
import SectionHeading from '../components/common/SectionHeading'
import RestaurantCard from '../components/restaurants/RestaurantCard'
import RestaurantFilters from '../components/restaurants/RestaurantFilters'
import { cuisineOptions, restaurants } from '../data/mockData'

const DEFAULT_FILTERS = {
  search: '',
  cuisine: '',
  rating: '',
  price: '',
  eta: '',
  vegOnly: false,
}

const etaMax = (eta) =>
  Number.parseInt(eta.split('–').pop().replace(/\D/g, ''), 10)

function applyFilters(list, filters) {
  const search = filters.search.trim().toLowerCase()

  return list.filter((restaurant) => {
    if (
      search &&
      !restaurant.name.toLowerCase().includes(search) &&
      !restaurant.cuisine.toLowerCase().includes(search)
    ) {
      return false
    }
    if (filters.cuisine && restaurant.cuisine !== filters.cuisine) return false
    if (filters.rating && restaurant.rating < Number(filters.rating))
      return false
    if (filters.price && restaurant.price !== filters.price) return false
    if (filters.eta && etaMax(restaurant.deliveryEta) > Number(filters.eta))
      return false
    if (filters.vegOnly && !restaurant.vegAvailable) return false
    return true
  })
}

export default function ExplorePage() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS)

  const results = useMemo(
    () => applyFilters(restaurants, filters),
    [filters]
  )

  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.cuisine !== '' ||
    filters.rating !== '' ||
    filters.price !== '' ||
    filters.eta !== '' ||
    filters.vegOnly

  return (
    <section className="py-14 sm:py-20">
      <div className="container-page">
        <SectionHeading
          eyebrow="Explore"
          title="Every restaurant on Twiggy Genie"
          description="Filter by cuisine, rating, price, delivery ETA, and vegetarian availability — all filters combine."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside aria-label="Restaurant filters">
            <RestaurantFilters
              filters={filters}
              onChange={setFilters}
              onClear={() => setFilters(DEFAULT_FILTERS)}
              cuisineOptions={cuisineOptions}
              resultCount={results.length}
            />
          </aside>

          <div>
            {results.length === 0 ? (
              <div className="card flex flex-col items-center gap-4 py-14 text-center">
                <SearchX className="h-10 w-10 text-neutral-300" aria-hidden="true" />
                <div>
                  <h2 className="text-lg font-semibold">No restaurants match</h2>
                  <p className="mt-1 text-sm text-neutral-500">
                    Try loosening a filter — a broader cuisine, lower rating, or
                    longer delivery window.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setFilters(DEFAULT_FILTERS)}
                  className="btn-primary"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <>
                {hasActiveFilters && (
                  <p className="mb-4 text-sm text-neutral-500">
                    Showing <strong className="text-dark">{results.length}</strong>{' '}
                    of {restaurants.length} restaurants for your filters.
                  </p>
                )}
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {results.map((restaurant) => (
                    <RestaurantCard key={restaurant.id} {...restaurant} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
