import { Link } from 'react-router-dom'
import { ArrowRight, Compass, Sparkles } from 'lucide-react'

export default function CtaBanner() {
  return (
    <section className="py-14 sm:py-20">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-2xl bg-dark px-6 py-12 text-center sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-primary/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-secondary/25 blur-3xl" />

          <span className="relative inline-flex items-center gap-2 rounded-sm bg-white/10 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/20">
            <Sparkles className="h-3.5 w-3.5 text-primary-light" aria-hidden="true" />
            Ready when you are
          </span>
          <h2 className="relative mx-auto mt-5 max-w-2xl text-2xl font-bold text-white sm:text-4xl">
            Let the Genie handle dinner tonight
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-sm text-neutral-300 sm:text-base">
            Create your account, set your taste profile, and start ordering in
            minutes. Your first AI-assisted meal is a tap away.
          </p>

          <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/signup" className="btn-primary w-full sm:w-auto">
              Get Started
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/explore"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-white/30 px-4 py-2.5 font-semibold text-white transition-colors duration-200 hover:border-primary-light hover:text-primary-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-light sm:w-auto"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              Explore Food
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
