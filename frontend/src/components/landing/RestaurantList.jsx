import SectionHeading from '../common/SectionHeading'
import RestaurantCard from '../restaurants/RestaurantCard'
import { restaurants } from '../../data/mockData'

export default function RestaurantList() {
  return (
    <section id="restaurants" className="scroll-mt-24 py-14 sm:py-20">
      <div className="container-page">
        <SectionHeading
          eyebrow="Featured restaurants"
          title="Top picks around you"
          description="Ranked by taste, speed, and trust — with AI highlights that explain why each spot made the list."
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {restaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} {...restaurant} />
          ))}
        </div>
      </div>
    </section>
  )
}
