import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Bike,
  ChefHat,
  Clock,
  Flame,
  MapPin,
  RotateCcw,
  Search,
  SearchX,
  ShieldAlert,
  ShoppingBag,
  Star,
  UtensilsCrossed,
} from 'lucide-react'
import ImgWithFallback from '../components/common/ImgWithFallback'
import DishCard from '../components/restaurants/DishCard'
import TempPage from '../components/common/TempPage'
import { restaurants, allergenOptions } from '../data/mockData'
import { getMenu } from '../data/mockMenus'
import { useCart } from '../hooks/useCart'

const DEFAULT_MENU_FILTERS = {
  search: '',
  category: 'All',
  diet: 'all',
  spice: 'any',
  price: 'any',
  excludedAllergens: [],
  sort: 'featured',
}

const selectClass =
  'w-full appearance-none rounded-md border border-neutral-200 bg-light px-3 py-2 text-sm text-dark transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30'

const dietMatches = {
  all: () => true,
  veg: (dish) => dish.veg,
  jain: (dish) => dish.jain,
  egg: (dish) => dish.egg,
  nonveg: (dish) => !dish.veg,
}

function filterMenu(dishes, filters) {
  const search = filters.search.trim().toLowerCase()

  const result = dishes.filter((dish) => {
    if (filters.category !== 'All' && dish.category !== filters.category)
      return false
    if (!dietMatches[filters.diet](dish)) return false
    if (filters.spice === 'mild' && dish.spice > 1) return false
    if (filters.spice === 'medium' && dish.spice !== 2) return false
    if (filters.spice === 'hot' && dish.spice !== 3) return false
    if (filters.price === 'low' && dish.price >= 250) return false
    if (filters.price === 'mid' && (dish.price < 250 || dish.price > 400))
      return false
    if (filters.price === 'high' && dish.price <= 400) return false
    if (
      filters.excludedAllergens.some((allergen) =>
        dish.allergens.includes(allergen)
      )
    )
      return false
    if (search && !dish.name.toLowerCase().includes(search)) return false
    return true
  })

  switch (filters.sort) {
    case 'price-asc':
      return result.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return result.sort((a, b) => b.price - a.price)
    case 'rating':
      return result.sort((a, b) => b.rating - a.rating)
    default:
      return result
  }
}

export default function RestaurantDetailPage() {
  const { id } = useParams()
  const restaurant = restaurants.find((item) => item.id === id)
  const menu = restaurant ? getMenu(id) : null

  const [filters, setFilters] = useState(DEFAULT_MENU_FILTERS)
  const [menuSearch, setMenuSearch] = useState('')
  const { cart, totals, note, addItem, incItem, decItem } = useCart()

  const set = (key) => (event) =>
    setFilters((prev) => ({ ...prev, [key]: event.target.value }))

  const toggleAllergenExclusion = (allergen) =>
    setFilters((prev) => ({
      ...prev,
      excludedAllergens: prev.excludedAllergens.includes(allergen)
        ? prev.excludedAllergens.filter((item) => item !== allergen)
        : [...prev.excludedAllergens, allergen],
    }))

  const dishQty = (dishId) =>
    cart.restaurantId === restaurant?.id
      ? cart.items.find((item) => item.id === dishId)?.qty ?? 0
      : 0

  const filteredDishes = useMemo(
    () => (menu ? filterMenu(menu.dishes, filters) : []),
    [menu, filters]
  )

  const sections = useMemo(() => {
    if (!menu) return []
    if (filters.category !== 'All') {
      return [{ name: filters.category, dishes: filteredDishes }]
    }
    return menu.categories
      .map((name) => ({
        name,
        dishes: filteredDishes.filter((dish) => dish.category === name),
      }))
      .filter((section) => section.dishes.length > 0)
  }, [menu, filters.category, filteredDishes])

  const cartCount = cart.items.reduce((sum, item) => sum + item.qty, 0)

  if (!restaurant) {
    return (
      <TempPage
        title="Restaurant not found"
        icon={UtensilsCrossed}
        description={`No mock restaurant matches the id "${id}". Once the backend phase ships, this screen will load live restaurant data by id.`}
      />
    )
  }

  return (
    <section className="pb-14">
      <div className="container-page pt-6">
        {note && (
          <p className="mb-4 rounded-md bg-primary/10 px-4 py-3 text-sm font-medium text-primary-dark">
            {note}
          </p>
        )}
        <Link
          to="/explore"
          className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 transition-colors duration-200 hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to all restaurants
        </Link>

        {/* Banner */}
        <div className="relative overflow-hidden rounded-2xl">
          <ImgWithFallback
            src={restaurant.image}
            alt={`${restaurant.name} ambience`}
            className="h-56 w-full object-cover sm:h-72"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/45 to-dark/10" />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-white sm:text-4xl">
                  {restaurant.name}
                </h1>
                <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-200">
                  <span>{restaurant.cuisine}</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {restaurant.location}
                  </span>
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-md bg-white/95 px-3 py-1.5 text-sm font-bold text-secondary-dark">
                <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                {restaurant.rating}
                <span className="text-xs font-normal text-neutral-500">
                  ({restaurant.reviews} reviews)
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Info chips */}
        <div className="mt-5 flex flex-wrap gap-2.5">
          <span
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-semibold ${
              restaurant.isOpen
                ? 'bg-secondary/10 text-secondary-dark'
                : 'bg-neutral-200 text-neutral-600'
            }`}
          >
            <Clock className="h-4 w-4" aria-hidden="true" />
            {restaurant.isOpen ? 'Open now' : 'Closed now'}
            {restaurant.isOpen ? ' · 11 AM – 11 PM' : ` · ${restaurant.badge}`}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-light-soft px-3 py-1.5 text-sm font-medium text-neutral-700">
            <ChefHat className="h-4 w-4 text-primary" aria-hidden="true" />
            Avg prep {restaurant.prepTime}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-light-soft px-3 py-1.5 text-sm font-medium text-neutral-700">
            <Bike className="h-4 w-4 text-primary" aria-hidden="true" />
            Delivery ETA {restaurant.deliveryEta} · {restaurant.deliveryFee}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-light-soft px-3 py-1.5 text-sm font-medium text-neutral-700">
            <Flame className="h-4 w-4 text-primary" aria-hidden="true" />
            Price {restaurant.price}
          </span>
          {cartCount > 0 && (
            <Link
              to="/cart"
              className="ml-auto inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-primary-dark"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              {cartCount} item{cartCount === 1 ? '' : 's'} · ₹{totals.total}
            </Link>
          )}
        </div>

        {/* Category navigation */}
        {menu && (
          <nav aria-label="Menu categories" className="mt-8 flex flex-wrap gap-2">
            {['All', ...menu.categories].map((category) => (
              <button
                key={category}
                type="button"
                onClick={() =>
                  setFilters((prev) => ({ ...prev, category }))
                }
                className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                  filters.category === category
                    ? 'bg-primary text-white'
                    : 'bg-light-soft text-neutral-600 hover:bg-primary/10 hover:text-primary-dark'
                }`}
              >
                {category}
              </button>
            ))}
          </nav>
        )}

        {/* Menu search + filters */}
        {menu && (
          <div className="card mt-5 space-y-4">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={menuSearch}
                onChange={(event) => {
                  setMenuSearch(event.target.value)
                  setFilters((prev) => ({
                    ...prev,
                    search: event.target.value,
                  }))
                }}
                placeholder="Search within this menu…"
                aria-label="Search within menu"
                className="w-full rounded-md border border-neutral-200 bg-light py-2.5 pl-9 pr-3 text-sm placeholder:text-neutral-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <label className="block">
                <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-neutral-400">
                  Diet
                </span>
                <select value={filters.diet} onChange={set('diet')} className={selectClass}>
                  <option value="all">All diets</option>
                  <option value="veg">Vegetarian</option>
                  <option value="jain">Jain-friendly</option>
                  <option value="egg">Eggetarian</option>
                  <option value="nonveg">Non-vegetarian</option>
                </select>
              </label>

              <label className="block">
                <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-neutral-400">
                  Spice level
                </span>
                <select value={filters.spice} onChange={set('spice')} className={selectClass}>
                  <option value="any">Any spice</option>
                  <option value="mild">Mild</option>
                  <option value="medium">Medium</option>
                  <option value="hot">Hot</option>
                </select>
              </label>

              <label className="block">
                <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-neutral-400">
                  Price range
                </span>
                <select value={filters.price} onChange={set('price')} className={selectClass}>
                  <option value="any">Any price</option>
                  <option value="low">Under ₹250</option>
                  <option value="mid">₹250 – ₹400</option>
                  <option value="high">Above ₹400</option>
                </select>
              </label>

              <label className="block">
                <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-neutral-400">
                  Sort by
                </span>
                <select value={filters.sort} onChange={set('sort')} className={selectClass}>
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                  <option value="rating">Rating: high to low</option>
                </select>
              </label>
            </div>

            <div>
              <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-neutral-400">
                <ShieldAlert className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                Exclude allergens
              </p>
              <div className="flex flex-wrap gap-2">
                {allergenOptions.map((allergen) => {
                  const active = filters.excludedAllergens.includes(allergen)
                  return (
                    <button
                      key={allergen}
                      type="button"
                      onClick={() => toggleAllergenExclusion(allergen)}
                      aria-pressed={active}
                      className={`rounded-sm border px-2.5 py-1 text-xs font-medium transition-colors duration-200 ${
                        active
                          ? 'border-red-300 bg-red-50 text-red-600'
                          : 'border-neutral-200 bg-light text-neutral-600 hover:border-red-200 hover:text-red-500'
                      }`}
                    >
                      No {allergen}
                    </button>
                  )
                })}
              </div>
              <p className="mt-2 text-[11px] text-neutral-400">
                Frontend filtering only — validated allergen safety arrives with
                the backend phase.
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-neutral-100 pt-3">
              <span className="text-xs font-medium text-neutral-500">
                {filteredDishes.length} dish
                {filteredDishes.length === 1 ? '' : 'es'} shown
              </span>
              <button
                type="button"
                onClick={() => {
                  setFilters(DEFAULT_MENU_FILTERS)
                  setMenuSearch('')
                }}
                className="btn-primary px-3 py-1.5 text-xs"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset menu filters
              </button>
            </div>
          </div>
        )}

        {/* Menu sections */}
        {menu && sections.length === 0 && (
          <div className="card mt-6 flex flex-col items-center gap-3 py-12 text-center">
            <SearchX className="h-9 w-9 text-neutral-300" aria-hidden="true" />
            <p className="text-sm text-neutral-500">
              No dishes match your current filters. Try resetting them.
            </p>
          </div>
        )}

        {sections.map((section) => (
          <div key={section.name} className="mt-10">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold tracking-tight">
                {section.name}
              </h2>
              <span className="text-xs font-medium text-neutral-400">
                {section.dishes.length} items
              </span>
            </div>
            <div className="mt-4 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {section.dishes.map((dish) => (
                <DishCard
                  key={dish.id}
                  dish={dish}
                  qty={dishQty(dish.id)}
                  onAdd={() => addItem(dish, restaurant)}
                  onInc={() => incItem(dish.id)}
                  onDec={() => decItem(dish.id)}
                />
              ))}
            </div>
          </div>
        ))}

        {cartCount > 0 && (
          <div className="sticky bottom-20 mt-10 lg:bottom-6">
            <div className="card flex flex-wrap items-center justify-between gap-3 border-primary/30 bg-white shadow-lg">
              <p className="text-sm font-medium text-dark">
                {cartCount} item{cartCount === 1 ? '' : 's'} ·{' '}
                <strong>₹{totals.total}</strong>
              </p>
              <Link to="/cart" className="btn-primary">
                Review cart
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
