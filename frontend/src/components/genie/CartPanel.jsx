import { ShoppingBag } from 'lucide-react'
import { useCart } from '../../hooks/useCart'

/** Live cart panel rendered beside the Genie conversation. */
export default function CartPanel() {
  const { cart, totals } = useCart()

  return (
    <div className="card flex h-full flex-col">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-base font-semibold">
          <ShoppingBag className="h-4 w-4 text-primary" aria-hidden="true" />
          Live cart
        </h2>
        {cart.items.length > 0 && (
          <span className="badge-primary">
            {cart.items.reduce((sum, item) => sum + item.qty, 0)} items
          </span>
        )}
      </div>

      {cart.items.length === 0 ? (
        <p className="mt-4 flex-1 text-sm text-neutral-500">
          The cart is empty. When the Genie picks dishes, they will appear here
          in real time.
        </p>
      ) : (
        <>
          <p className="mt-3 text-sm font-semibold">{cart.restaurantName}</p>
          <p className="text-xs text-neutral-500">ETA {cart.eta}</p>
          <ul className="mt-3 flex-1 space-y-2 text-sm">
            {cart.items.map((item) => (
              <li key={item.id} className="flex justify-between gap-3">
                <span className="min-w-0 truncate text-neutral-600">
                  {item.name} × {item.qty}
                </span>
                <span className="shrink-0 font-medium">
                  ₹{item.price * item.qty}
                </span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-1.5 border-t border-neutral-100 pt-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-neutral-500">Subtotal</dt>
              <dd className="font-medium">₹{totals.subtotal}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-neutral-500">Delivery</dt>
              <dd className="font-medium">
                {totals.deliveryFee === 0 ? 'Free' : `₹${totals.deliveryFee}`}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-neutral-500">GST (5%)</dt>
              <dd className="font-medium">₹{totals.tax}</dd>
            </div>
            <div className="flex justify-between text-base">
              <dt className="font-bold">Total</dt>
              <dd className="font-bold text-primary-dark">₹{totals.total}</dd>
            </div>
          </dl>
        </>
      )}
    </div>
  )
}
