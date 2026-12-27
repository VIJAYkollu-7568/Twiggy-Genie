import { Link } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import { quickSearches } from '../../data/mockData'

/** Quick access card for the AI ordering assistant. */
export default function GenieQuickAccess() {
  return (
    <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-primary/15 to-secondary/15 p-5 ring-1 ring-primary/20">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-dark text-primary-light">
          <Sparkles className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-base font-semibold">Ask your Genie</h2>
          <p className="text-xs text-neutral-600">
            Craving something specific? Just say it.
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {quickSearches.slice(0, 3).map((item) => (
          <span
            key={item}
            className="rounded-sm bg-white/70 px-2.5 py-1 text-xs font-medium text-neutral-700"
          >
            “{item} under ₹300”
          </span>
        ))}
      </div>

      <Link to="/genie" className="btn-primary mt-4 w-full">
        <Sparkles className="h-4 w-4" aria-hidden="true" />
        Start a conversation
      </Link>
    </div>
  )
}
