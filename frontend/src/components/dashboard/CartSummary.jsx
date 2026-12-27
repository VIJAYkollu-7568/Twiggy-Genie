import { Link } from 'react-router-dom'
import { ArrowRight, ShoppingBag } from 'lucide-react'
import { useCart } from '../../hooks/useCart'

/** Live snapshot of the shared cart with totals and a checkout entry. */
export default function CartSummary() {
  const { cart, totals } = useCart()

  return (
    <div className="card flex h-full flex-col">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-base font-semibold">
          <ShoppingBag className="h-4 w-4 text-primary" aria-hidden="true" />
          Current cart
        </h2>
        {cart.items.length > 0 && (
          <span className="badge-primary">
            {cart.items.reduce((sum, item) => sum + item.qty, 0)} items
          </span>
        )}
      </div>

      {cart.items.length === 0 ? (
        <p className="mt-4 flex-1 text-sm text-neutral-500">
          Nothing in the cart yet — add dishes from any restaurant page.
        </p>
      ) : (
        <>
          <p className="mt-3 text-sm font-semibold">{cart.restaurantName}</p>
          <ul className="mt-3 flex-1 space-y-2 text-sm">
            {cart.items.map((item) => (
              <li key={item.id} className="flex justify-between gap-3">
                <span className="min-w-0 truncate text-neutral-600">
                  {item.name} × {item.qty}
                </span>
                <span className="shrink-0 font-semibold">
                  ₹{item.price * item.qty}
                </span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-1.5 border-t border-neutral-100 pt-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-neutral-500">Subtotal</dt>
              <dd className="font-semibold">₹{totals.subtotal}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-neutral-500">Delivery</dt>
              <dd className="font-semibold text-secondary-dark">
                {totals.deliveryFee === 0 ? 'Free' : `₹${totals.deliveryFee}`}
              </dd>
            </div>
            <div className="flex justify-between text-base">
              <dt className="font-semibold">Total</dt>
              <dd className="font-bold text-primary-dark">₹{totals.total}</dd>
            </div>
          </dl>
        </>
      )}

      <Link to="/cart" className="btn-primary mt-5 w-full">
        Review & checkout
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  )
}
