import { Clock, Flame, Minus, Plus, ShieldAlert, Star } from 'lucide-react'
import ImgWithFallback from '../common/ImgWithFallback'

function DietMark({ veg, egg, jain }) {
  const label = veg ? (jain ? 'Jain-friendly vegetarian' : 'Vegetarian') : egg ? 'Eggetarian' : 'Non-vegetarian'
  const border = veg ? 'border-secondary' : egg ? 'border-amber-500' : 'border-red-600'
  const dot = veg ? 'bg-secondary' : egg ? 'bg-amber-500' : 'bg-red-600'
  return (
    <span
      title={label}
      aria-label={label}
      className={`flex h-4 w-4 items-center justify-center rounded-[3px] border-2 bg-white ${border}`}
    >
      <span className={`h-2 w-2 rounded-full ${dot}`} />
    </span>
  )
}

const spiceLabels = ['Mild', 'Lightly spicy', 'Medium spice', 'Hot']

/**
 * Reusable menu item card with diet/Jain/spice/allergen info, prep time,
 * and add-to-cart that swaps into quantity controls once added.
 */
export default function DishCard({ dish, qty = 0, onAdd, onInc, onDec }) {
  return (
    <article className="card group flex flex-col p-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <div className="relative overflow-hidden rounded-t-lg">
        <ImgWithFallback
          src={dish.image}
          alt={dish.name}
          className="h-36 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-sm bg-white/95 px-1.5 py-1">
          <DietMark veg={dish.veg} egg={dish.egg} jain={dish.jain} />
        </span>
        {dish.jain && (
          <span className="absolute right-3 top-3 rounded-sm bg-secondary px-2 py-0.5 text-[10px] font-bold text-white">
            JAIN
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-semibold leading-snug">{dish.name}</h3>
          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-secondary-dark">
            <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            {dish.rating}
          </span>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-500">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            {dish.prep} min prep
          </span>
          <span
            className="inline-flex items-center gap-1"
            title={spiceLabels[dish.spice]}
          >
            {Array.from({ length: dish.spice }).map((_, index) => (
              <Flame
                key={index}
                className="h-3.5 w-3.5 text-primary"
                aria-hidden="true"
              />
            ))}
            <span className="sr-only">{spiceLabels[dish.spice]}</span>
          </span>
        </div>

        {dish.allergens.length > 0 && (
          <p className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px] text-neutral-500">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-amber-600" aria-hidden="true" />
            {dish.allergens.join(' · ')}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <span className="text-sm font-bold text-primary-dark">
            ₹{dish.price}
          </span>

          {qty === 0 ? (
            <button type="button" onClick={onAdd} className="btn-primary px-3 py-1.5 text-xs">
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add
            </button>
          ) : (
            <div className="inline-flex items-center gap-1 rounded-md bg-primary text-white">
              <button
                type="button"
                onClick={onDec}
                aria-label={`Remove one ${dish.name}`}
                className="flex h-8 w-8 items-center justify-center rounded-md transition-colors duration-200 hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="min-w-6 text-center text-sm font-bold" aria-live="polite">
                {qty}
              </span>
              <button
                type="button"
                onClick={onInc}
                aria-label={`Add one more ${dish.name}`}
                className="flex h-8 w-8 items-center justify-center rounded-md transition-colors duration-200 hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
