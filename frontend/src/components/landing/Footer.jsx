import { AtSign, Globe, MessageCircle, UtensilsCrossed } from 'lucide-react'

const columns = [
  {
    title: 'Platform',
    items: ['Restaurants', 'Cuisines', 'Order tracking', 'AI assistant'],
  },
  {
    title: 'Company',
    items: ['About', 'Careers', 'Partner with us', 'Press'],
  },
  {
    title: 'Support',
    items: ['Help center', 'Contact', 'Refunds', 'Privacy'],
  },
]

const socials = [
  { label: 'Community chat', icon: MessageCircle },
  { label: 'Website', icon: Globe },
  { label: 'Social', icon: AtSign },
]

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-dark text-neutral-300">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
              <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-lg font-bold tracking-tight text-white">
              Twiggy <span className="text-primary-light">Genie</span>
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-400">
            The AI-powered food ordering platform. Discover restaurants, order
            securely, and track every delivery — with a Genie that learns what
            you love.
          </p>
          <div className="mt-5 flex gap-2">
            {socials.map(({ label, icon: Icon }) => (
              <span
                key={label}
                title={label}
                className="flex h-9 w-9 items-center justify-center rounded-md bg-white/5 text-neutral-300 transition-colors duration-200 hover:bg-primary hover:text-white"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>

        {columns.map(({ title, items }) => (
          <nav key={title} aria-label={title}>
            <h3 className="text-sm font-semibold text-white">{title}</h3>
            <ul className="mt-4 space-y-2.5">
              {items.map((item) => (
                <li
                  key={item}
                  className="text-sm text-neutral-400 transition-colors duration-200 hover:text-primary-light"
                >
                  {item}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-neutral-500 sm:flex-row">
          <p>© 2026 Twiggy Genie. All rights reserved.</p>
          <p>Frontend phase — mock data, no live services yet.</p>
        </div>
      </div>
    </footer>
  )
}
