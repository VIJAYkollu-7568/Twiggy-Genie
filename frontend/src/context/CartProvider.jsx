import { useCallback, useMemo, useState } from 'react'
import {
  CartContext,
  TAX_RATE,
  parseFee,
  readStoredOrders,
  restaurantById,
  seedCart,
  writeStoredOrders,
} from './cartStore'

/**
 * Shared mock cart for the frontend phase.
 * Invariant: the cart always belongs to exactly one restaurant; adding an
 * item from a different restaurant replaces the cart and surfaces a note.
 */
export default function CartProvider({ children }) {
  const [cart, setCart] = useState(seedCart)
  const [note, setNote] = useState('')

  const addItem = useCallback((dish, restaurant) => {
    setNote('')
    setCart((prev) => {
      const entry = {
        id: dish.id,
        name: dish.name,
        price: dish.price,
        qty: 1,
        veg: dish.veg,
        egg: dish.egg,
        jain: dish.jain,
        allergens: dish.allergens ?? [],
      }

      if (prev.restaurantId !== restaurant.id) {
        return {
          restaurantId: restaurant.id,
          restaurantName: restaurant.name,
          items: [entry],
          eta: restaurant.deliveryEta,
          deliveryFee: restaurant.deliveryFee,
        }
      }

      const existing = prev.items.find((item) => item.id === entry.id)
      return {
        ...prev,
        eta: restaurant.deliveryEta,
        deliveryFee: restaurant.deliveryFee,
        items: existing
          ? prev.items.map((item) =>
              item.id === entry.id ? { ...item, qty: item.qty + 1 } : item
            )
          : [...prev.items, entry],
      }
    })
  }, [])

  const incItem = useCallback((itemId) => {
    setCart((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === itemId ? { ...item, qty: item.qty + 1 } : item
      ),
    }))
  }, [])

  const decItem = useCallback((itemId) => {
    setCart((prev) => ({
      ...prev,
      items: prev.items
        .map((item) =>
          item.id === itemId ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0),
    }))
  }, [])

  const removeItem = useCallback((itemId) => {
    setCart((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== itemId),
    }))
  }, [])

  const clearCart = useCallback(() => {
    setCart({
      restaurantId: '',
      restaurantName: '',
      items: [],
      eta: '',
      deliveryFee: '',
    })
    setNote('')
  }, [])

  /** Mock-only order placement: no payment, no backend, local history only. */
  const placeMockOrder = useCallback(
    (currentCart, totals) => {
      const order = {
        id: `tgw-${Math.floor(2000 + Math.random() * 8000)}`,
        restaurantId: currentCart.restaurantId,
        restaurantName: currentCart.restaurantName,
        dishes: currentCart.items.map(({ id, name, qty, price }) => ({
          id,
          name,
          qty,
          price,
        })),
        total: totals.total,
        date: 'Just now',
        status: 'PLACED',
        etaText: `Arriving in about ${currentCart.eta || '30 min'}`,
      }
      writeStoredOrders([order, ...readStoredOrders()])
      clearCart()
      return order
    },
    [clearCart]
  )

  /** Reorder support: loads an existing mock order back into the cart. */
  const loadOrderIntoCart = useCallback((order) => {
    const restaurant = restaurantById(order.restaurantId)
    setCart({
      restaurantId: order.restaurantId,
      restaurantName: order.restaurantName,
      items: order.dishes.map((dish) => ({
        id: dish.id ?? dish.name,
        name: dish.name,
        price: dish.price,
        qty: dish.qty,
        veg: true,
        egg: false,
        jain: dish.name.toLowerCase().includes('jain'),
        allergens: [],
      })),
      eta: restaurant?.deliveryEta ?? '25–35 min',
      deliveryFee: restaurant?.deliveryFee ?? 'Free',
    })
    setNote(`Loaded your ${order.restaurantName} order back into the cart.`)
  }, [])

  const totals = useMemo(() => {
    const subtotal = cart.items.reduce(
      (sum, item) => sum + item.price * item.qty,
      0
    )
    const deliveryFee = parseFee(cart.deliveryFee)
    const tax = Math.round(subtotal * TAX_RATE)
    return { subtotal, deliveryFee, tax, total: subtotal + deliveryFee + tax }
  }, [cart])

  const value = useMemo(
    () => ({
      cart,
      totals,
      note,
      setNote,
      addItem,
      incItem,
      decItem,
      removeItem,
      clearCart,
      placeMockOrder,
      loadOrderIntoCart,
    }),
    [
      cart,
      totals,
      note,
      addItem,
      incItem,
      decItem,
      removeItem,
      clearCart,
      placeMockOrder,
      loadOrderIntoCart,
    ]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
