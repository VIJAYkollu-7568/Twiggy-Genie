import { useEffect, useRef, useState } from 'react'
import { Send, Sparkles, Trash2, UserRound } from 'lucide-react'
import ToolTrace from '../components/genie/ToolTrace'
import CartPanel from '../components/genie/CartPanel'
import ConfirmPanel from '../components/genie/ConfirmPanel'
import { useCart } from '../hooks/useCart'
import { restaurants } from '../data/mockData'
import { getProfile } from '../services/mockUserService'

const spiceRoute = restaurants.find((item) => item.id === 'spice-route')

const geniePicks = [
  {
    id: 'spice-route-8',
    name: 'Jeera Rice',
    price: 179,
    veg: true,
    egg: false,
    jain: true,
    spice: 0,
    allergens: [],
  },
  {
    id: 'spice-route-10',
    name: 'Veg Dum Biryani',
    price: 269,
    veg: true,
    egg: false,
    jain: true,
    spice: 2,
    allergens: [],
  },
]

const sampleUserPrompt =
  'I want spicy vegetarian food under ₹300, without peanuts.'
const sampleGenieReply =
  'I will look for suitable vegetarian restaurants and dishes.'

function greeting(profile) {
  return `Hi ${profile.name.split(' ')[0]}! I'm your Twiggy Genie. Tell me what you're craving — cuisine, spice level, budget, or allergens to avoid — and I'll build the cart for you.`
}

function composeReply(prompt) {
  const text = prompt.toLowerCase()

  if (text.includes('peanut') || text.includes('spicy') || text.includes('vegetarian')) {
    return `${sampleGenieReply} Based on your ${getProfile().diet} profile with peanut and dairy exclusions, Spice Route (4.8★, ETA 25–35 min) has safe picks under ₹300: Veg Dum Biryani (₹269, medium spice) and Jeera Rice (₹179). Both are Jain-friendly and peanut-free — I've added them to your cart and prepared an order preview.`
  }
  if (text.includes('jain')) {
    return `Got it — Jain-friendly only, no onion or garlic. Spice Route and Greens & Grains both carry Jain-certified dishes tonight. I've added Jain Paneer Kofta and Jeera Rice to your cart and prepared a preview for you to approve.`
  }
  if (text.includes('burger') || text.includes('cheap') || text.includes('₹200')) {
    return 'Burger Lab is your fastest budget pick: Jain Special Burger at ₹199 with free delivery in 15–25 minutes. I put one in your cart with a side of Peri Peri Fries — check the preview panel to confirm.'
  }
  if (text.includes('sushi')) {
    return 'For sushi, Sakura Bay (4.9★) has the Veg California Roll at ₹349 and a Jain cucumber roll at ₹299. I added one of each to your cart and staged an order preview — approve it whenever you are ready.'
  }
  return "Tell me a little more — cuisine, budget, spice level, or allergens — and I'll narrow it down and stage a cart for you."
}

const toolScript = [
  { name: 'search_restaurants', detail: '3 vegetarian-friendly restaurants match · filters: veg, budget ≤ ₹300, no peanuts' },
  { name: 'get_menu', detail: 'Fetched Spice Route menu · 13 dishes across 4 categories' },
  { name: 'check_dietary_restrictions', detail: 'Profile: vegetarian · excluded allergens: Dairy, Peanuts · flagged 0 conflicts in picks' },
  { name: 'add_items_to_cart', detail: 'Added Veg Dum Biryani ×1 (₹269) and Jeera Rice ×1 (₹179) from Spice Route' },
  { name: 'preview_order', detail: 'Order staged · subtotal ₹448 · delivery Free · ETA 25–35 min · awaiting user confirmation' },
]

const suggestions = [
  sampleUserPrompt,
  'Something Jain-friendly tonight',
  'Cheap burgers under ₹200',
  'Sushi for two under ₹900',
]

export default function GeniePage() {
  const { cart, totals, addItem, clearCart, placeMockOrder } = useCart()
  const profile = getProfile()

  const [messages, setMessages] = useState(() => [
    { id: 1, role: 'genie', text: greeting(profile) },
    { id: 2, role: 'user', text: sampleUserPrompt },
    { id: 3, role: 'genie', text: `${sampleGenieReply} I've preloaded matching picks in the tool panel to the right — run another prompt any time.` },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [tools, setTools] = useState([])
  const [awaitingConfirm, setAwaitingConfirm] = useState(false)
  const [placedOrderId, setPlacedOrderId] = useState(null)

  const timers = useRef([])
  const nextId = useRef(4)

  useEffect(
    () => () => {
      timers.current.forEach((timer) => window.clearTimeout(timer))
    },
    []
  )

  const schedule = (fn, delay) => {
    timers.current.push(window.setTimeout(fn, delay))
  }

  const clearConversation = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer))
    timers.current = []
    setMessages([{ id: nextId.current++, role: 'genie', text: greeting(profile) }])
    setTools([])
    setTyping(false)
    setAwaitingConfirm(false)
    setPlacedOrderId(null)
    setInput('')
  }

  const runGenieTurn = (prompt) => {
    const reply = composeReply(prompt)
    const streamId = nextId.current++

    setMessages((prev) => [
      ...prev,
      { id: nextId.current++, role: 'user', text: prompt },
    ])
    setTyping(true)
    setTools([])

    schedule(() => {
      setTyping(false)
      setMessages((prev) => [...prev, { id: streamId, role: 'genie', text: '' }])
      setAwaitingConfirm(false)
      setPlacedOrderId(null)

      let index = 0
      const streamStep = () => {
        index += 3
        setMessages((prev) =>
          prev.map((message) =>
            message.id === streamId
              ? { ...message, text: reply.slice(0, index) }
              : message
          )
        )
        if (index < reply.length) {
          schedule(streamStep, 18)
        } else {
          runToolSequence()
        }
      }
      schedule(streamStep, 60)
    }, 700)
  }

  const runToolSequence = () => {
    toolScript.forEach((tool, index) => {
      schedule(() => {
        setTools((prev) => [...prev, tool])
        if (tool.name === 'add_items_to_cart') {
          geniePicks.forEach((dish) => addItem(dish, spiceRoute))
        }
        if (tool.name === 'preview_order') {
          setAwaitingConfirm(true)
        }
      }, 500 * (index + 1))
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const prompt = input.trim()
    if (!prompt || typing) return
    setInput('')
    runGenieTurn(prompt)
  }

  const handleConfirm = () => {
    const order = placeMockOrder(cart, totals)
    setAwaitingConfirm(false)
    setPlacedOrderId(order.id)
    setMessages((prev) => [
      ...prev,
      {
        id: nextId.current++,
        role: 'genie',
        text: `Order ${order.id} is staged as a local mock order — no payment was processed. You can watch its simulated status from the tracking page.`,
      },
    ])
  }

  const handleCancel = () => {
    setAwaitingConfirm(false)
    clearCart()
    setMessages((prev) => [
      ...prev,
      {
        id: nextId.current++,
        role: 'genie',
        text: 'No problem — I cleared the cart. Tell me what to change and I\'ll stage a fresh preview.',
      },
    ])
  }

  return (
    <section className="py-10 sm:py-14">
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          {/* Chat column */}
          <div className="card flex min-h-[560px] flex-col p-0">
            <header className="flex items-center justify-between border-b border-neutral-100 p-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-dark text-primary-light">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h1 className="text-base font-semibold">Twiggy Genie</h1>
                  <p className="text-xs text-neutral-500">
                    Mock assistant · Gemini arrives in the AI phase
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={clearConversation}
                className="inline-flex items-center gap-1.5 rounded-md border border-neutral-200 px-3 py-1.5 text-xs font-semibold text-neutral-500 transition-colors duration-200 hover:border-red-200 hover:text-red-500"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Clear chat
              </button>
            </header>

            <div
              className="flex-1 space-y-4 overflow-y-auto p-4"
              role="log"
              aria-live="polite"
            >
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex items-end gap-2.5 ${
                    message.role === 'user' ? 'flex-row-reverse' : ''
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                      message.role === 'user'
                        ? 'bg-gradient-to-br from-primary to-secondary text-white'
                        : 'bg-dark text-primary-light'
                    }`}
                  >
                    {message.role === 'user' ? (
                      <UserRound className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                  <p
                    className={`max-w-[80%] rounded-lg px-3.5 py-2.5 text-sm leading-relaxed ${
                      message.role === 'user'
                        ? 'bg-primary text-white'
                        : 'bg-light-soft text-neutral-700'
                    }`}
                  >
                    {message.text}
                    {message.role === 'genie' && message.text === '' && (
                      <span className="inline-flex items-center gap-1">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary [animation-delay:150ms]" />
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary [animation-delay:300ms]" />
                      </span>
                    )}
                  </p>
                </div>
              ))}

              {typing && (
                <div className="flex items-end gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-dark text-primary-light">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="inline-flex items-center gap-1 rounded-lg bg-light-soft px-3.5 py-3">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary [animation-delay:150ms]" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary [animation-delay:300ms]" />
                  </p>
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="border-t border-neutral-100 p-4">
              <div className="flex flex-wrap gap-2 pb-3">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => runGenieTurn(suggestion)}
                    disabled={typing}
                    className="rounded-sm bg-light-soft px-2.5 py-1 text-xs font-medium text-neutral-600 transition-colors duration-200 hover:bg-primary/10 hover:text-primary-dark disabled:opacity-50"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Ask the Genie for food ideas…"
                  aria-label="Message the Genie"
                  className="flex-1 rounded-md border border-neutral-200 bg-light px-3 py-2.5 text-sm placeholder:text-neutral-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
                <button type="submit" className="btn-primary px-4" disabled={typing || input.trim() === ''}>
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send
                </button>
              </div>
            </form>
          </div>

          {/* Side column */}
          <div className="space-y-5">
            <ToolTrace tools={tools} />
            <CartPanel />
            <ConfirmPanel
              visible={awaitingConfirm}
              placedOrderId={placedOrderId}
              restaurantName={cart.restaurantName}
              total={totals.total}
              onConfirm={handleConfirm}
              onCancel={handleCancel}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
