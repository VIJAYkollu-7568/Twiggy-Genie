import { Link } from 'react-router-dom'
import { ArrowRight, Bike, ChefHat, IndianRupee, Star } from 'lucide-react'
import ImgWithFallback from '../common/ImgWithFallback'

/** Shared restaurant card: name, image, cuisine, rating, prep/ETA, price, status. */
export default function RestaurantCard({
  id,
  name,
  cuisine,
  rating,
  reviews,
  prepTime,
  deliveryEta,
  deliveryFee,
  price,
  isOpen,
  vegAvailable,
  location,
  badge,
  image,
  actionLabel = 'Explore menu',
}) {
  return (
    <article className="card group flex flex-col p-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative overflow-hidden rounded-t-lg">
        <ImgWithFallback
          src={image}
          alt={`${name} signature dishes`}
          className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {isOpen ? (
          badge && (
            <span className="absolute left-3 top-3 rounded-sm bg-dark/85 px-2.5 py-1 text-xs font-semibold text-white">
              {badge}
            </span>
          )
        ) : (
          <span className="absolute left-3 top-3 rounded-sm bg-neutral-800/90 px-2.5 py-1 text-xs font-semibold text-white">
            Closed now
          </span>
        )}
        <span
          className={`absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-sm px-2 py-1 text-xs font-semibold ${
            isOpen
              ? 'bg-secondary text-white'
              : 'bg-white/90 text-neutral-500'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isOpen ? 'bg-white' : 'bg-neutral-400'
            }`}
          />
          {isOpen ? 'Open' : 'Closed'}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold">{name}</h3>
            <p className="mt-0.5 text-sm text-neutral-500">
              {cuisine}
              {vegAvailable && (
                <span className="ml-2 rounded-sm bg-secondary/10 px-1.5 py-0.5 text-xs font-medium text-secondary-dark">
                  Veg available
                </span>
              )}
            </p>
          </div>
          <span
            title={`${reviews ?? 'many'} reviews`}
            className="inline-flex shrink-0 items-center gap-1 rounded-sm bg-secondary/10 px-2 py-1 text-xs font-bold text-secondary-dark"
          >
            <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            {rating}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-600">
          <span className="inline-flex items-center gap-1.5">
            <ChefHat className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            Cooks in {prepTime}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Bike className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            ETA {deliveryEta}
            {deliveryFee && (
              <span className="text-neutral-400">· {deliveryFee}</span>
            )}
          </span>
          <span className="inline-flex items-center gap-0.5 font-semibold text-primary-dark">
            {price}
            <IndianRupee className="hidden" aria-hidden="true" />
          </span>
        </div>

        {location && (
          <p className="mt-2 text-xs text-neutral-400">{location}</p>
        )}

        <div className="mt-auto pt-5">
          <Link
            to={`/restaurants/${id}`}
            className="btn-secondary w-full"
            aria-label={`${actionLabel} at ${name}`}
          >
            {actionLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}
