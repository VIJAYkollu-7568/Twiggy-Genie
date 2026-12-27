import { useState } from 'react'
import { ArrowRight, Search, Sparkles, Star } from 'lucide-react'
import ImgWithFallback from '../common/ImgWithFallback'
import { heroStats, HERO_IMAGE, quickSearches } from '../../data/mockData'

export default function Hero() {
  const [query, setQuery] = useState('')

  return (
    <section id="top" className="relative isolate overflow-hidden">
      <ImgWithFallback
        src={HERO_IMAGE}
        alt="A table full of freshly served dishes"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-dark/85 via-dark/75 to-dark/90" />

      <div className="container-page py-16 text-center sm:py-24">
        <span className="inline-flex items-center gap-2 rounded-sm bg-white/10 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/20 animate-fade-up">
          <Sparkles className="h-3.5 w-3.5 text-primary-light" aria-hidden="true" />
          AI-assisted ordering, powered by your Genie
        </span>

        <h1 className="mx-auto mt-6 max-w-3xl text-3xl font-bold leading-tight text-white animate-fade-up delay-100 sm:text-5xl lg:text-6xl">
          Your Food. <span className="text-primary-light">Your AI.</span> Your
          Choice.
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-neutral-200 animate-fade-up delay-200 sm:text-base">
          Twiggy Genie blends restaurant discovery with an AI ordering
          assistant. Describe what you crave — a cuisine, a mood, a budget —
          and watch personalized picks, smart carts, and live order tracking
          come together in one flow.
        </p>

        <form
          className="mx-auto mt-8 flex max-w-xl flex-col gap-3 animate-fade-up delay-300 sm:flex-row"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder='Try "spicy biryani under 30 minutes"'
              aria-label="Search food"
              className="w-full rounded-md border border-white/20 bg-white/95 py-3 pl-10 pr-3 text-sm text-dark placeholder:text-neutral-400 shadow-lg focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>
          <button type="submit" className="btn-primary">
            Search food
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 animate-fade-up delay-400">
          <span className="text-xs text-neutral-400">Popular:</span>
          {quickSearches.map((item) => (
            <a
              key={item}
              href="#restaurants"
              className="rounded-sm bg-white/10 px-2.5 py-1 text-xs font-medium text-neutral-100 ring-1 ring-white/15 transition-colors duration-200 hover:bg-primary/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-light"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="mx-auto mt-10 flex max-w-2xl items-center justify-center gap-2 text-left text-primary-light animate-fade-up delay-500">
          <span className="flex items-center gap-0.5">
            {[0, 1, 2, 3, 4].map((index) => (
              <Star
                key={index}
                className="h-4 w-4 fill-current"
                aria-hidden="true"
              />
            ))}
          </span>
          <span className="text-sm text-neutral-300">
            4.9 average satisfaction across 60k+ AI-assisted orders
          </span>
        </div>

        <dl className="mx-auto mt-10 grid max-w-2xl grid-cols-3 gap-4 animate-fade-up delay-500">
          {heroStats.map(({ id, value, label }) => (
            <div
              key={id}
              className="rounded-lg bg-white/10 p-4 ring-1 ring-white/15 transition-transform duration-300 hover:-translate-y-1"
            >
              <dt className="order-2 mt-1 text-xs text-neutral-300 sm:text-sm">
                {label}
              </dt>
              <dd className="order-1 text-xl font-bold text-white sm:text-2xl">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
