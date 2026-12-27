import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight, ClipboardList } from 'lucide-react'
import { getAllOrders } from '../../context/cartStore'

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
  OUT_FOR_DELIVERY: 'On the way',
  DELIVERED: 'Delivered',
}

/** Latest mock orders with one-click detail navigation. */
export default function RecentOrders() {
  const orders = getAllOrders().slice(0, 3)

  return (
    <div className="card flex h-full flex-col">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-base font-semibold">
          <ClipboardList className="h-4 w-4 text-primary" aria-hidden="true" />
          Recent orders
        </h2>
        <Link
          to="/orders"
          className="inline-flex items-center gap-1 text-xs font-semibold text-primary-dark transition-colors duration-200 hover:text-primary"
        >
          View all
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <ul className="mt-4 flex-1 space-y-3">
        {orders.map((order) => (
          <li key={order.id}>
            <Link
              to={`/orders/${order.id}`}
              className="group flex items-center justify-between gap-3 rounded-md border border-neutral-100 bg-light px-3.5 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-sm"
            >
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium text-dark">
                  {order.restaurantName} · {order.dishes[0]?.name}
                  {order.dishes.length > 1
                    ? ` +${order.dishes.length - 1} more`
                    : ''}
                </span>
                <span className="mt-0.5 block text-xs text-neutral-500">
                  {order.date} · ₹{order.total}
                </span>
              </span>
              <span className="inline-flex shrink-0 items-center gap-2">
                <span
                  className={`rounded-sm px-2 py-1 text-xs font-semibold ${
                    statusStyles[order.status] ?? statusStyles.PLACED
                  }`}
                >
                  {statusLabels[order.status] ?? order.status}
                </span>
                <ChevronRight
                  className="h-4 w-4 text-neutral-300 transition-colors duration-200 group-hover:text-primary"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
