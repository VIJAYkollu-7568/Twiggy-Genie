import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Bike,
  CheckCircle2,
  MapPin,
  Minus,
  Plus,
  ShieldAlert,
  ShoppingBag,
  Trash2,
  UtensilsCrossed,
} from 'lucide-react'
import { useCart } from '../hooks/useCart'
import { restaurants } from '../data/mockData'
import { getProfile } from '../services/mockUserService'

export default function CartPage() {
  const { cart, totals, note, incItem, decItem, removeItem, clearCart, placeMockOrder } =
    useCart()
  const [placedOrder, setPlacedOrder] = useState(null)

  const restaurant = restaurants.find((item) => item.id === cart.restaurantId)
  const profile = getProfile()

  const cartAllergens = [...new Set(cart.items.flatMap((item) => item.allergens))]
  const riskyAllergens = cartAllergens.filter((allergen) =>
    profile.allergens.includes(allergen)
  )

  const handleConfirm = () => {
    const order = placeMockOrder(cart, totals)
    setPlacedOrder(order)
  }

  if (placedOrder) {
    return (
      <section className="py-14 sm:py-20">
        <div className="container-page max-w-2xl">
          <div className="card animate-fade-up text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </span>
            <h1 className="mt-5 text-2xl font-bold tracking-tight">
              Mock order confirmed
            </h1>
            <p className="mt-3 text-sm text-neutral-600">
              Order <strong>{placedOrder.id}</strong> from{' '}
              <strong>{placedOrder.restaurantName}</strong> was recorded in
              local mock history only. No payment was processed and no real
              order was placed — billing and dispatch arrive with the backend
              phase.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to={`/orders/${placedOrder.id}`} className="btn-primary">
                Track this mock order
              </Link>
              <Link to="/explore" className="btn-secondary">
                Keep exploring
              </Link>
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (cart.items.length === 0) {
    return (
      <section className="py-14 sm:py-20">
        <div className="container-page max-w-2xl">
          <div className="card animate-fade-up text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <ShoppingBag className="h-7 w-7" aria-hidden="true" />
            </span>
            <h1 className="mt-5 text-2xl font-bold tracking-tight">
              Your cart is empty
            </h1>
            <p className="mt-3 text-sm text-neutral-600">
              Add dishes from any restaurant — the cart holds one restaurant at
              a time, so switching kitchens swaps the cart automatically.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/explore" className="btn-primary">
                Explore restaurants
              </Link>
              <Link to="/dashboard" className="btn-secondary">
                Back to dashboard
              </Link>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-14 sm:py-20">
      <div className="container-page max-w-6xl">
        {note && (
          <p className="mb-6 rounded-md bg-primary/10 px-4 py-3 text-sm font-medium text-primary-dark">
            {note}
          </p>
        )}

        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          <div className="space-y-6">
            {/* Restaurant info */}
            <div className="card flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <UtensilsCrossed className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h1 className="text-xl font-bold tracking-tight">
                    {cart.restaurantName}
                  </h1>
                  <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-sm text-neutral-500">
                    <span>{restaurant?.cuisine}</span>
                    <span className="inline-flex items-center gap-1">
                      <Bike className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      ETA {cart.eta}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      {restaurant?.location}
                    </span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={clearCart}
                className="inline-flex items-center gap-1.5 rounded-md border border-neutral-200 px-3 py-2 text-xs font-semibold text-neutral-500 transition-colors duration-200 hover:border-red-200 hover:text-red-500"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Empty cart
              </button>
            </div>

            {/* Items */}
            <ul className="card divide-y divide-neutral-100 p-0">
              {cart.items.map((item) => (
                <li key={item.id} className="flex items-center gap-4 p-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{item.name}</p>
                    <p className="mt-0.5 text-xs text-neutral-500">
                      ₹{item.price} each
                      {item.jain && (
                        <span className="ml-2 rounded-sm bg-secondary/10 px-1.5 py-0.5 text-[10px] font-bold text-secondary-dark">
                          JAIN
                        </span>
                      )}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1 rounded-md bg-primary text-white">
                    <button
                      type="button"
                      onClick={() => decItem(item.id)}
                      aria-label={`Decrease ${item.name} quantity`}
                      className="flex h-8 w-8 items-center justify-center rounded-md transition-colors duration-200 hover:bg-primary-dark"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="min-w-6 text-center text-sm font-bold">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => incItem(item.id)}
                      aria-label={`Increase ${item.name} quantity`}
                      className="flex h-8 w-8 items-center justify-center rounded-md transition-colors duration-200 hover:bg-primary-dark"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <span className="w-16 text-right text-sm font-bold">
                    ₹{item.price * item.qty}
                  </span>

                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="flex h-8 w-8 items-center justify-center rounded-md text-neutral-300 transition-colors duration-200 hover:bg-light-soft hover:text-red-500"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>

            {/* Order preview */}
            <div className="card">
              <h2 className="text-base font-semibold">Order preview</h2>
              <p className="mt-1 text-xs text-neutral-500">
                A final look before the mock confirmation — nothing is charged.
              </p>

              <dl className="mt-4 space-y-2 text-sm">
                {cart.items.map((item) => (
                  <div key={`preview-${item.id}`} className="flex justify-between gap-4">
                    <dt className="text-neutral-600">
                      {item.name} × {item.qty}
                    </dt>
                    <dd className="font-medium">₹{item.price * item.qty}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-md bg-light-soft p-4">
                  <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-neutral-400">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    Delivery address
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                    {profile.address}
                  </p>
                </div>
                <div className="rounded-md bg-light-soft p-4">
                  <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-neutral-400">
                    <Bike className="h-3.5 w-3.5" aria-hidden="true" />
                    Estimated delivery
                  </p>
                  <p className="mt-2 text-sm text-neutral-700">{cart.eta} from now</p>
                  <p className="mt-3 text-xs text-neutral-500">
                    Dietary preference: <strong>{profile.diet}</strong>
                  </p>
                </div>
              </div>

              {riskyAllergens.length > 0 ? (
                <p className="mt-4 flex items-start gap-2 rounded-md bg-amber-50 px-3 py-2.5 text-xs leading-relaxed text-amber-700 ring-1 ring-amber-200">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  Allergen warning: this cart contains {riskyAllergens.join(', ')},
                  which are on your avoid list. The Genie will exclude these in the
                  backend phase; please double-check before confirming.
                </p>
              ) : (
                <p className="mt-4 rounded-md bg-secondary/10 px-3 py-2.5 text-xs text-secondary-dark">
                  No conflicts with your allergen profile ({profile.allergens.join(', ') || 'none'}).
                </p>
              )}

              <button type="button" onClick={handleConfirm} className="btn-primary mt-6 w-full">
                Confirm Order
              </button>
              <p className="mt-2 text-center text-[11px] text-neutral-400">
                Mock confirmation only — no payment is processed at any point.
              </p>
            </div>
          </div>

          {/* Bill */}
          <aside className="card sticky top-20 h-fit">
            <h2 className="text-base font-semibold">Bill details</h2>
            <dl className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-neutral-500">Subtotal</dt>
                <dd className="font-semibold">₹{totals.subtotal}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-neutral-500">Delivery fee</dt>
                <dd className="font-semibold">
                  {totals.deliveryFee === 0 ? 'Free' : `₹${totals.deliveryFee}`}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-neutral-500">GST (5%)</dt>
                <dd className="font-semibold">₹{totals.tax}</dd>
              </div>
              <div className="flex justify-between border-t border-neutral-100 pt-3 text-base">
                <dt className="font-bold">Grand total</dt>
                <dd className="font-bold text-primary-dark">₹{totals.total}</dd>
              </div>
            </dl>
            <p className="mt-4 text-[11px] leading-relaxed text-neutral-400">
              One restaurant per cart. Adding dishes from another kitchen will
              replace this cart with that restaurant's items.
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}
