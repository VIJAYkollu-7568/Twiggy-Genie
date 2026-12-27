import { SearchX, Star } from 'lucide-react'
import ImgWithFallback from '../common/ImgWithFallback'
import { popularDishes } from '../../data/mockData'

function VegMark({ veg }) {
  return (
    <span
      title={veg ? 'Vegetarian' : 'Non-vegetarian'}
      className={`flex h-4 w-4 items-center justify-center rounded-[3px] border-2 bg-white ${
        veg ? 'border-secondary' : 'border-red-600'
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${veg ? 'bg-secondary' : 'bg-red-600'}`}
      />
    </span>
  )
}

/** Popular dish cards; `query` filters them so the search box is functional. */
export default function PopularDishes({ query }) {
  const normalized = query.trim().toLowerCase()
  const dishes = normalized
    ? popularDishes.filter(
        (dish) =>
          dish.name.toLowerCase().includes(normalized) ||
          dish.restaurant.toLowerCase().includes(normalized)
      )
    : popularDishes

  if (dishes.length === 0) {
    return (
      <div className="card flex flex-col items-center gap-3 py-10 text-center">
        <SearchX className="h-8 w-8 text-neutral-300" aria-hidden="true" />
        <p className="text-sm text-neutral-500">
          No dishes match “{query.trim()}” yet. Try another craving or ask the
          Genie.
        </p>
      </div>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {dishes.map(({ id, name, restaurant, price, veg, rating, image }) => (
        <article
          key={id}
          className="card group flex flex-col p-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
        >
          <div className="relative overflow-hidden rounded-t-lg">
            <ImgWithFallback
              src={image}
              alt={name}
              className="h-36 w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute left-3 top-3 rounded-sm bg-white/95 p-1">
              <VegMark veg={veg} />
            </span>
          </div>
          <div className="flex flex-1 flex-col p-4">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-sm font-semibold leading-snug">{name}</h3>
              <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-secondary-dark">
                <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                {rating}
              </span>
            </div>
            <p className="mt-1 text-xs text-neutral-500">{restaurant}</p>
            <p className="mt-auto pt-3 text-sm font-bold text-primary-dark">
              ₹{price}
            </p>
          </div>
        </article>
      ))}
    </div>
  )
}
