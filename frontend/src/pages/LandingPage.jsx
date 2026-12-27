import Hero from '../components/landing/Hero'
import CuisineGrid from '../components/landing/CuisineGrid'
import HowItWorks from '../components/landing/HowItWorks'
import RestaurantList from '../components/landing/RestaurantList'
import CtaBanner from '../components/landing/CtaBanner'
import Footer from '../components/landing/Footer'

export default function LandingPage() {
  return (
    <>
      <Hero />
      <CuisineGrid />
      <HowItWorks />
      <RestaurantList />
      <CtaBanner />
      <Footer />
    </>
  )
}
