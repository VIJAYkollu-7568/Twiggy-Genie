import { useState } from 'react'
import SectionHeading from '../components/common/SectionHeading'
import RestaurantCard from '../components/restaurants/RestaurantCard'
import DashboardSearch from '../components/dashboard/DashboardSearch'
import CuisineShortcuts from '../components/dashboard/CuisineShortcuts'
import PopularDishes from '../components/dashboard/PopularDishes'
import CartSummary from '../components/dashboard/CartSummary'
import RecentOrders from '../components/dashboard/RecentOrders'
import GenieQuickAccess from '../components/dashboard/GenieQuickAccess'
import { restaurants } from '../data/mockData'
import { getProfile } from '../services/mockUserService'

export default function DashboardPage() {
  const [query, setQuery] = useState('')
  const profile = getProfile()

  return (
    <section className="space-y-10 py-10 sm:py-14">
      <div className="container-page space-y-10">
        <DashboardSearch
          name={profile.name}
          query={query}
          onQueryChange={setQuery}
        />

        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-400">
            Cuisine shortcuts
          </h2>
          <CuisineShortcuts />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <RecentOrders />
          </div>
          <div className="space-y-6">
            <CartSummary />
            <GenieQuickAccess />
          </div>
        </div>
      </div>

      <div className="border-y border-neutral-200 bg-white py-12">
        <div className="container-page">
          <SectionHeading
            eyebrow="Recommended for you"
            title="Picked around your taste profile"
            description={`Matched to your ${profile.diet} preference, ${
              profile.allergens.length > 0
                ? `avoiding ${profile.allergens.join(' and ').toLowerCase()}`
                : 'with no allergen filters'
            }, within your ${profile.budget} budget.`}
          />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {restaurants.slice(0, 3).map((restaurant) => (
              <RestaurantCard key={restaurant.id} {...restaurant} />
            ))}
          </div>
        </div>
      </div>

      <div className="container-page">
        <SectionHeading
          eyebrow="Popular dishes"
          title="What everyone is ordering"
          description="Use the search box above — this grid filters live as you type."
        />
        <div className="mt-8">
          <PopularDishes query={query} />
        </div>
      </div>
    </section>
  )
}
