// Mock cart/order storage helpers shared by the cart provider and pages.

import { createContext } from 'react'
import { mockCartItems, mockOrders, restaurants } from '../data/mockData'

export const TAX_RATE = 0.05

export const CartContext = createContext(null)

export const restaurantById = (id) =>
  restaurants.find((item) => item.id === id)

export const parseFee = (fee) => {
  if (!fee || fee === 'Free') return 0
  const digits = fee.replace(/\D/g, '')
  return digits ? Number(digits) : 0
}

const ORDERS_KEY = 'tg.mock.orders'

export const seedItems = mockCartItems.map(({ id, name, qty, price }) => ({
  id,
  name,
  qty,
  price,
  veg: true,
  egg: false,
  jain: false,
  allergens: name.includes('Paneer') ? ['Dairy'] : [],
}))

export const seedCart = () => ({
  restaurantId: 'spice-route',
  restaurantName: 'Spice Route',
  items: seedItems,
  eta: '25–35 min',
  deliveryFee: 'Free',
})

export function readStoredOrders() {
  try {
    const raw = window.localStorage.getItem(ORDERS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function writeStoredOrders(orders) {
  try {
    window.localStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
  } catch {
    // Mock mode tolerates unavailable storage.
  }
}

/** Combined mock order history: freshly placed mock orders first. */
export function getAllOrders() {
  return [...readStoredOrders(), ...mockOrders]
}
