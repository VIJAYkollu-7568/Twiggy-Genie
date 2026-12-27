import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ImgWithFallback from '../common/ImgWithFallback'
import { cuisines } from '../../data/mockData'

/** Compact horizontal cuisine shortcut tiles. */
export default function CuisineShortcuts() {
  return (
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
      {cuisines.map(({ id, name, image }) => (
        <Link
          key={id}
          to="/explore"
          className="group relative overflow-hidden rounded-lg ring-1 ring-neutral-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
        >
          <ImgWithFallback
            src={image}
            alt={name}
            className="h-20 w-full object-cover transition-transform duration-500 group-hover:scale-110 sm:h-24"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-dark/85 to-transparent" />
          <span className="absolute inset-x-0 bottom-0 flex items-center justify-between p-2 text-xs font-semibold text-white">
            {name}
            <ArrowRight className="h-3 w-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true" />
          </span>
        </Link>
      ))}
    </div>
  )
}
