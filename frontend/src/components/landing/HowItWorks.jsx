import { Search, ShoppingBag, Truck } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import { howItWorksSteps } from '../../data/mockData'

const icons = {
  search: Search,
  bag: ShoppingBag,
  truck: Truck,
}

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 border-y border-neutral-200 bg-white py-14 sm:py-20"
    >
      <div className="container-page">
        <SectionHeading
          eyebrow="How it works"
          title="Three taps from craving to doorstep"
          description="Twiggy Genie keeps discovery, ordering, and tracking in one continuous flow."
        />

        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {howItWorksSteps.map(({ id, icon, title, description }, index) => {
            const Icon = icons[icon]
            return (
              <li
                key={id}
                className="card relative transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <span className="absolute right-4 top-4 text-4xl font-black text-neutral-100 select-none">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {description}
                </p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
