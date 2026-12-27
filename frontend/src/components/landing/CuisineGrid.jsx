import SectionHeading from '../common/SectionHeading'
import ImgWithFallback from '../common/ImgWithFallback'
import { cuisines } from '../../data/mockData'

export default function CuisineGrid() {
  return (
    <section id="cuisines" className="scroll-mt-24 py-14 sm:py-20">
      <div className="container-page">
        <SectionHeading
          eyebrow="Featured cuisines"
          title="Cravings, sorted by cuisine"
          description="Jump straight into the flavors you love — or let the Genie mix things up with something new nearby."
        />

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {cuisines.map(({ id, name, tagline, image }) => (
            <a
              key={id}
              href="#restaurants"
              className="group relative overflow-hidden rounded-lg ring-1 ring-neutral-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <ImgWithFallback
                src={image}
                alt={name}
                className="h-32 w-full object-cover transition-transform duration-500 group-hover:scale-110 sm:h-36"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/85 via-dark/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3">
                <p className="text-sm font-semibold text-white">{name}</p>
                <p className="mt-0.5 text-xs text-neutral-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {tagline}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
