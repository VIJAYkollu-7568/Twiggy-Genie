import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, ClipboardList, RotateCcw, SearchX } from 'lucide-react'
import SectionHeading from '../components/common/SectionHeading'
import { getAllOrders } from '../context/cartStore'
import { useCart } from '../hooks/useCart'

const statusStyles = {
  PLACED: 'bg-neutral-200 text-neutral-700',
  ACCEPTED: 'bg-primary/10 text-primary-dark',
  PREPARING: 'bg-amber-100 text-amber-700',
  OUT_FOR_DELIVERY: 'bg-primary text-white',
  DELIVERED: 'bg-secondary/10 text-secondary-dark',
}

const statusLabels = {
  PLACED: 'Placed',
  ACCEPTED: 'Accepted',
  PREPARING: 'Preparing',
  OUT_FOR_DELIVERY: 'Out for delivery',
  DELIVERED: 'Delivered',
}

export default function OrdersPage() {
  const navigate = useNavigate()
  const { loadOrderIntoCart } = useCart()
  const orders = getAllOrders()

  const handleReorder = (order) => {
    loadOrderIntoCart(order)
    navigate('/cart')
  }

  return (
    <section className="py-14 sm:py-20">
      <div className="container-page max-w-4xl">
        <SectionHeading
          eyebrow="Order history"
          title="Every mock order, one tap away"
          description="View details or load a past order straight back into the cart — all local mock data for now."
        />

        {orders.length === 0 ? (
          <div className="card mt-10 flex flex-col items-center gap-3 py-12 text-center">
            <SearchX className="h-9 w-9 text-neutral-300" aria-hidden="true" />
            <p className="text-sm text-neutral-500">
              No mock orders yet. Confirm one from the cart to see it here.
            </p>
          </div>
        ) : (
          <ul className="mt-10 space-y-4">
            {orders.map((order) => (
              <li key={order.id} className="card animate-fade-up">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <ClipboardList className="h-4 w-4 text-primary" aria-hidden="true" />
                      <span className="text-xs font-bold tracking-wide text-neutral-400">
                        {order.id}
                      </span>
                      <span
                        className={`rounded-sm px-2 py-0.5 text-xs font-semibold ${
                          statusStyles[order.status] ?? statusStyles.PLACED
                        }`}
                      >
                        {statusLabels[order.status] ?? order.status}
                      </span>
                    </div>
                    <h2 className="mt-2 text-lg font-semibold">
                      {order.restaurantName}
                    </h2>
                    <p className="mt-1 text-xs text-neutral-500">{order.date}</p>
                    <ul className="mt-3 space-y-1">
                      {order.dishes.map((dish, index) => (
                        <li key={`${order.id}-${index}`} className="text-sm text-neutral-600">
                          {dish.name} × {dish.qty}
                          <span className="ml-2 text-xs text-neutral-400">
                            ₹{dish.price * dish.qty}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col items-end gap-3">
                    <span className="text-lg font-bold text-primary-dark">
                      ₹{order.total}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      <Link
                        to={`/orders/${order.id}`}
                        className="btn-secondary px-3 py-2 text-xs"
                      >
                        View details
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleReorder(order)}
                        className="btn-primary px-3 py-2 text-xs"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        Reorder
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
