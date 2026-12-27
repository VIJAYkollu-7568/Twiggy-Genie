import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  Bike,
  CheckCircle2,
  ChefHat,
  ClipboardCheck,
  PackageSearch,
  UtensilsCrossed,
} from 'lucide-react'
import TempPage from '../components/common/TempPage'
import { getAllOrders } from '../context/cartStore'
import { useCart } from '../hooks/useCart'
import { ORDER_STATUSES, restaurants } from '../data/mockData'
import { getProfile } from '../services/mockUserService'

const stageIcons = {
  PLACED: ClipboardCheck,
  ACCEPTED: CheckCircle2,
  PREPARING: ChefHat,
  OUT_FOR_DELIVERY: Bike,
  DELIVERED: PackageSearch,
}

const stageDescriptions = {
  PLACED: 'Order received by Twiggy Genie.',
  ACCEPTED: 'The restaurant accepted your order.',
  PREPARING: 'Your food is being freshly prepared.',
  OUT_FOR_DELIVERY: 'A rider is on the way to you.',
  DELIVERED: 'Enjoy your meal!',
}

export default function OrderDetailPage() {
  const { id } = useParams()
  const order = useMemo(
    () => getAllOrders().find((item) => item.id === id),
    [id]
  )
  const { loadOrderIntoCart } = useCart()

  // Simulated frontend-only status updates: an undelivered order advances one
  // stage every few seconds until DELIVERED. Replaced by the backend order
  // simulator later.
  const [override, setOverride] = useState(null)
  const liveStatus =
    override && order && override.id === order.id
      ? override.status
      : order?.status ?? 'PLACED'

  useEffect(() => {
    const currentIndex = ORDER_STATUSES.indexOf(liveStatus)
    if (!order || currentIndex === -1 || currentIndex >= ORDER_STATUSES.length - 1) {
      return undefined
    }
    const timer = window.setTimeout(() => {
      setOverride({ id: order.id, status: ORDER_STATUSES[currentIndex + 1] })
    }, 5000)
    return () => window.clearTimeout(timer)
  }, [liveStatus, order])

  if (!order) {
    return (
      <TempPage
        icon={PackageSearch}
        title={`Order ${id}`}
        description="No mock order matches this id in your local history."
      />
    )
  }

  const restaurant = restaurants.find((item) => item.id === order.restaurantId)
  const profile = getProfile()
  const currentIndex = ORDER_STATUSES.indexOf(liveStatus)

  return (
    <section className="py-14 sm:py-20">
      <div className="container-page max-w-4xl">
        <Link
          to="/orders"
          className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 transition-colors duration-200 hover:text-primary"
        >
          ← Back to order history
        </Link>

        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <div className="space-y-6">
            {/* Header */}
            <div className="card flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <UtensilsCrossed className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h1 className="text-xl font-bold tracking-tight">
                    {order.restaurantName}
                  </h1>
                  <p className="mt-0.5 text-xs text-neutral-500">
                    Order {order.id} · {order.date}
                  </p>
                </div>
              </div>
              <span className="badge-primary">
                {liveStatus.replaceAll('_', ' ').toLowerCase()}
              </span>
            </div>

            {/* Timeline */}
            <div className="card">
              <h2 className="text-base font-semibold">Live status</h2>
              <p className="mt-1 text-sm text-secondary-dark">{order.etaText}</p>
              <p className="mt-1 text-xs text-neutral-400">
                Simulated frontend updates — the backend order simulator will
                drive these events later.
              </p>

              <ol className="mt-6 space-y-0">
                {ORDER_STATUSES.map((stage, index) => {
                  const Icon = stageIcons[stage]
                  const reached = index <= currentIndex
                  const active = index === currentIndex
                  return (
                    <li key={stage} className="relative flex gap-4 pb-7 last:pb-0">
                      {index < ORDER_STATUSES.length - 1 && (
                        <span
                          className={`absolute left-[17px] top-10 h-full w-0.5 ${
                            index < currentIndex ? 'bg-secondary' : 'bg-neutral-200'
                          }`}
                        />
                      )}
                      <span
                        className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                          reached
                            ? active
                              ? 'bg-primary text-white'
                              : 'bg-secondary text-white'
                            : 'bg-light-soft text-neutral-300'
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="pt-1.5">
                        <p
                          className={`text-sm font-semibold ${
                            reached ? 'text-dark' : 'text-neutral-400'
                          }`}
                        >
                          {stage.replaceAll('_', ' ')}
                          {active && (
                            <span className="ml-2 rounded-sm bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold uppercase text-primary-dark">
                              current
                            </span>
                          )}
                        </p>
                        <p className="mt-0.5 text-xs text-neutral-500">
                          {stageDescriptions[stage]}
                        </p>
                      </div>
                    </li>
                  )
                })}
              </ol>
            </div>

            {/* Details */}
            <div className="card">
              <h2 className="text-base font-semibold">Order details</h2>
              <ul className="mt-4 space-y-2">
                {order.dishes.map((dish, index) => (
                  <li
                    key={`${order.id}-detail-${index}`}
                    className="flex justify-between gap-4 text-sm"
                  >
                    <span className="text-neutral-600">
                      {dish.name} × {dish.qty}
                    </span>
                    <span className="font-semibold">₹{dish.price * dish.qty}</span>
                  </li>
                ))}
              </ul>
              <dl className="mt-4 space-y-1.5 border-t border-neutral-100 pt-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-neutral-500">Restaurant ETA</dt>
                  <dd className="font-medium">{restaurant?.deliveryEta}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-neutral-500">Deliver to</dt>
                  <dd className="max-w-56 text-right font-medium">
                    {profile.address}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-neutral-100 pt-2 text-base">
                  <dt className="font-bold">Total</dt>
                  <dd className="font-bold text-primary-dark">₹{order.total}</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={() => loadOrderIntoCart(order)}
                className="btn-primary mt-5 w-full"
              >
                Load this order into the cart
              </button>
            </div>
          </div>

          {/* Side summary */}
          <aside className="card sticky top-20 h-fit space-y-4">
            <h2 className="text-base font-semibold">Summary</h2>
            <p className="text-sm text-neutral-600">
              {restaurant?.cuisine} · {restaurant?.location}
            </p>
            <p className="text-sm text-neutral-600">
              Current status:{' '}
              <strong>{liveStatus.replaceAll('_', ' ').toLowerCase()}</strong>
            </p>
            <p className="text-sm text-neutral-600">
              Estimated arrival: <strong>{order.etaText}</strong>
            </p>
            <Link to="/orders" className="btn-secondary w-full">
              All orders
            </Link>
          </aside>
        </div>
      </div>
    </section>
  )
}
