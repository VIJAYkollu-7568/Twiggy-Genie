import { Link } from 'react-router-dom'
import { CheckCircle2, ShieldCheck, XCircle } from 'lucide-react'

/**
 * Explicit mock-order confirmation block with Yes/Cancel actions.
 * Nothing is charged and no real order is created.
 */
export default function ConfirmPanel({
  visible,
  placedOrderId,
  restaurantName,
  total,
  onConfirm,
  onCancel,
}) {
  if (placedOrderId) {
    return (
      <div className="card border-secondary/40 bg-secondary/5 text-center">
        <CheckCircle2 className="mx-auto h-8 w-8 text-secondary" aria-hidden="true" />
        <h2 className="mt-3 text-base font-semibold">Mock order recorded</h2>
        <p className="mt-2 text-xs leading-relaxed text-neutral-600">
          {placedOrderId} from {restaurantName} was saved to local mock history
          only — no payment was processed and no real order exists yet.
        </p>
        <Link to={`/orders/${placedOrderId}`} className="btn-secondary mt-4 w-full">
          Track mock order
        </Link>
      </div>
    )
  }

  if (!visible) {
    return (
      <div className="card flex items-center gap-3 text-left opacity-80">
        <ShieldCheck className="h-8 w-8 shrink-0 text-neutral-300" aria-hidden="true" />
        <p className="text-xs leading-relaxed text-neutral-500">
          After the Genie previews an order, an explicit confirmation with Yes /
          Cancel appears here. Nothing is placed until you approve it.
        </p>
      </div>
    )
  }

  return (
    <div className="card border-primary/40 bg-primary/5">
      <h2 className="text-base font-semibold">Confirm this mock order?</h2>
      <p className="mt-2 text-xs leading-relaxed text-neutral-600">
        {restaurantName} · total ₹{total}. Confirming only records a local mock
        order — no payment is processed and no restaurant is contacted.
      </p>
      <div className="mt-4 flex gap-3">
        <button type="button" onClick={onConfirm} className="btn-primary flex-1">
          Yes, Place Order
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-neutral-300 px-4 py-2.5 text-sm font-semibold text-neutral-600 transition-colors duration-200 hover:border-red-300 hover:text-red-500"
        >
          <XCircle className="h-4 w-4" aria-hidden="true" />
          Cancel
        </button>
      </div>
    </div>
  )
}
