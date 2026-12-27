// Mock per-restaurant menus for the frontend phase.
// Each cuisine owns a dish template; every restaurant of that cuisine serves a
// menu generated from it, so detail pages work for all mock restaurants.

import { restaurants } from './mockData'

const IMG = {
  curry:
    'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=60',
  pizza:
    'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=60',
  burger:
    'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=60',
  sushi:
    'https://images.unsplash.com/photo-1579871494447-9811cf80c669?auto=format&fit=crop&w=800&q=60',
  ramen:
    'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=60',
  salad:
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=60',
  dessert:
    'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=800&q=60',
}

/**
 * Dish fields:
 *  name, category, price, rating, prep (minutes), spice (0–3),
 *  veg / egg / jain booleans, allergens list, imageKey.
 */
const templates = {
  'North Indian': [
    { name: 'Paneer Tikka', category: 'Starters', price: 249, rating: 4.6, prep: 15, spice: 2, veg: true, egg: false, jain: false, allergens: ['Dairy'], imageKey: 'curry' },
    { name: 'Soya Chaap Masala', category: 'Starters', price: 229, rating: 4.4, prep: 18, spice: 2, veg: true, egg: false, jain: false, allergens: ['Soy', 'Gluten'], imageKey: 'curry' },
    { name: 'Tandoori Chicken (Half)', category: 'Starters', price: 319, rating: 4.7, prep: 25, spice: 3, veg: false, egg: false, jain: false, allergens: [], imageKey: 'curry' },
    { name: 'Paneer Butter Masala', category: 'Main Course', price: 289, rating: 4.8, prep: 25, spice: 1, veg: true, egg: false, jain: false, allergens: ['Dairy'], imageKey: 'curry' },
    { name: 'Dal Makhani', category: 'Main Course', price: 279, rating: 4.8, prep: 30, spice: 1, veg: true, egg: false, jain: false, allergens: ['Dairy'], imageKey: 'curry' },
    { name: 'Butter Chicken', category: 'Main Course', price: 349, rating: 4.9, prep: 30, spice: 2, veg: false, egg: false, jain: false, allergens: ['Dairy'], imageKey: 'curry' },
    { name: 'Jain Paneer Kofta', category: 'Main Course', price: 299, rating: 4.5, prep: 25, spice: 1, veg: true, egg: false, jain: true, allergens: ['Dairy'], imageKey: 'curry' },
    { name: 'Jeera Rice', category: 'Breads & Rice', price: 179, rating: 4.3, prep: 15, spice: 0, veg: true, egg: false, jain: true, allergens: [], imageKey: 'curry' },
    { name: 'Garlic Naan (2 pc)', category: 'Breads & Rice', price: 99, rating: 4.7, prep: 10, spice: 0, veg: true, egg: false, jain: false, allergens: ['Gluten', 'Dairy'], imageKey: 'curry' },
    { name: 'Veg Dum Biryani', category: 'Breads & Rice', price: 269, rating: 4.6, prep: 35, spice: 2, veg: true, egg: false, jain: true, allergens: [], imageKey: 'curry' },
    { name: 'Chicken Dum Biryani', category: 'Breads & Rice', price: 329, rating: 4.8, prep: 40, spice: 3, veg: false, egg: false, jain: false, allergens: [], imageKey: 'curry' },
    { name: 'Gulab Jamun (2 pc)', category: 'Desserts', price: 129, rating: 4.7, prep: 8, spice: 0, veg: true, egg: false, jain: true, allergens: ['Dairy'], imageKey: 'dessert' },
    { name: 'Rasmalai (2 pc)', category: 'Desserts', price: 149, rating: 4.6, prep: 8, spice: 0, veg: true, egg: false, jain: true, allergens: ['Dairy', 'Tree nuts'], imageKey: 'dessert' },
  ],
  Pizza: [
    { name: 'Garlic Breadsticks', category: 'Starters', price: 159, rating: 4.5, prep: 8, spice: 0, veg: true, egg: false, jain: false, allergens: ['Gluten', 'Dairy'], imageKey: 'pizza' },
    { name: 'BBQ Chicken Wings', category: 'Starters', price: 259, rating: 4.6, prep: 15, spice: 1, veg: false, egg: false, jain: false, allergens: [], imageKey: 'burger' },
    { name: 'Jain Margherita', category: 'Pizzas', price: 279, rating: 4.6, prep: 12, spice: 0, veg: true, egg: false, jain: true, allergens: ['Gluten', 'Dairy'], imageKey: 'pizza' },
    { name: 'Farmhouse Veggie', category: 'Pizzas', price: 349, rating: 4.7, prep: 14, spice: 1, veg: true, egg: false, jain: false, allergens: ['Gluten', 'Dairy'], imageKey: 'pizza' },
    { name: 'Paneer Makhani Pizza', category: 'Pizzas', price: 379, rating: 4.5, prep: 14, spice: 1, veg: true, egg: false, jain: false, allergens: ['Gluten', 'Dairy'], imageKey: 'pizza' },
    { name: 'Pepperoni Classic', category: 'Pizzas', price: 429, rating: 4.8, prep: 14, spice: 1, veg: false, egg: false, jain: false, allergens: ['Gluten', 'Dairy'], imageKey: 'pizza' },
    { name: 'Egg & Cheese Pizza', category: 'Pizzas', price: 319, rating: 4.4, prep: 14, spice: 0, veg: false, egg: true, jain: false, allergens: ['Gluten', 'Dairy', 'Eggs'], imageKey: 'pizza' },
    { name: 'Garlic Parmesan Rice', category: 'Sides', price: 199, rating: 4.3, prep: 12, spice: 0, veg: true, egg: false, jain: false, allergens: ['Dairy'], imageKey: 'salad' },
    { name: 'Sourdough Garlic Loaf', category: 'Sides', price: 129, rating: 4.5, prep: 10, spice: 0, veg: true, egg: false, jain: false, allergens: ['Gluten'], imageKey: 'pizza' },
    { name: 'Choco Lava Cake', category: 'Desserts', price: 149, rating: 4.8, prep: 6, spice: 0, veg: true, egg: false, jain: true, allergens: ['Dairy', 'Gluten'], imageKey: 'dessert' },
  ],
  Burgers: [
    { name: 'Classic Veg Burger', category: 'Burgers', price: 179, rating: 4.5, prep: 8, spice: 1, veg: true, egg: false, jain: false, allergens: ['Gluten', 'Soy'], imageKey: 'burger' },
    { name: 'Jain Special Burger', category: 'Burgers', price: 199, rating: 4.4, prep: 9, spice: 1, veg: true, egg: false, jain: true, allergens: ['Gluten'], imageKey: 'burger' },
    { name: 'Paneer Zinger Burger', category: 'Burgers', price: 219, rating: 4.6, prep: 10, spice: 2, veg: true, egg: false, jain: false, allergens: ['Gluten', 'Dairy'], imageKey: 'burger' },
    { name: 'Double Smash Chicken', category: 'Burgers', price: 249, rating: 4.7, prep: 12, spice: 2, veg: false, egg: false, jain: false, allergens: ['Gluten', 'Eggs'], imageKey: 'burger' },
    { name: 'Egg Bhurji Burger', category: 'Burgers', price: 199, rating: 4.4, prep: 9, spice: 1, veg: false, egg: true, jain: false, allergens: ['Gluten', 'Eggs'], imageKey: 'burger' },
    { name: 'Peri Peri Fries', category: 'Sides', price: 129, rating: 4.5, prep: 6, spice: 3, veg: true, egg: false, jain: false, allergens: [], imageKey: 'burger' },
    { name: 'Loaded Cheese Nachos', category: 'Sides', price: 189, rating: 4.4, prep: 10, spice: 2, veg: true, egg: false, jain: false, allergens: ['Dairy'], imageKey: 'burger' },
    { name: 'Choco Thick Shake', category: 'Shakes & Desserts', price: 149, rating: 4.6, prep: 4, spice: 0, veg: true, egg: false, jain: true, allergens: ['Dairy'], imageKey: 'dessert' },
  ],
  Sushi: [
    { name: 'Jain Cucumber Roll', category: 'Rolls & Nigiri', price: 299, rating: 4.3, prep: 12, spice: 0, veg: true, egg: false, jain: true, allergens: [], imageKey: 'sushi' },
    { name: 'Veg California Roll', category: 'Rolls & Nigiri', price: 349, rating: 4.5, prep: 15, spice: 0, veg: true, egg: false, jain: false, allergens: ['Sesame', 'Gluten'], imageKey: 'sushi' },
    { name: 'Tamago Nigiri', category: 'Rolls & Nigiri', price: 329, rating: 4.4, prep: 12, spice: 0, veg: false, egg: true, jain: false, allergens: ['Eggs', 'Soy'], imageKey: 'sushi' },
    { name: 'Salmon Nigiri', category: 'Rolls & Nigiri', price: 449, rating: 4.8, prep: 15, spice: 0, veg: false, egg: false, jain: false, allergens: ['Shellfish'], imageKey: 'sushi' },
    { name: 'Rainbow Platter', category: 'Rolls & Nigiri', price: 649, rating: 4.9, prep: 25, spice: 0, veg: false, egg: false, jain: false, allergens: ['Shellfish', 'Soy'], imageKey: 'sushi' },
    { name: 'Spicy Tuna Roll', category: 'Rolls & Nigiri', price: 429, rating: 4.7, prep: 16, spice: 3, veg: false, egg: false, jain: false, allergens: ['Shellfish', 'Soy'], imageKey: 'sushi' },
    { name: 'Miso Soup', category: 'Bowls & Soup', price: 129, rating: 4.4, prep: 6, spice: 1, veg: true, egg: false, jain: false, allergens: ['Soy'], imageKey: 'ramen' },
    { name: 'Teriyaki Rice Bowl', category: 'Bowls & Soup', price: 369, rating: 4.6, prep: 18, spice: 1, veg: true, egg: false, jain: false, allergens: ['Soy', 'Sesame'], imageKey: 'ramen' },
    { name: 'Mochi Ice Cream', category: 'Desserts', price: 159, rating: 4.6, prep: 5, spice: 0, veg: true, egg: false, jain: true, allergens: ['Dairy'], imageKey: 'dessert' },
  ],
  Ramen: [
    { name: 'Miso Veg Ramen', category: 'Ramen Bowls', price: 329, rating: 4.5, prep: 16, spice: 1, veg: true, egg: false, jain: false, allergens: ['Soy', 'Gluten'], imageKey: 'ramen' },
    { name: 'Jain Corn Ramen', category: 'Ramen Bowls', price: 299, rating: 4.3, prep: 15, spice: 1, veg: true, egg: false, jain: true, allergens: ['Gluten'], imageKey: 'ramen' },
    { name: 'Shoyu Ramen', category: 'Ramen Bowls', price: 359, rating: 4.6, prep: 18, spice: 1, veg: false, egg: true, jain: false, allergens: ['Gluten', 'Soy', 'Eggs'], imageKey: 'ramen' },
    { name: 'Tonkotsu Ramen', category: 'Ramen Bowls', price: 389, rating: 4.7, prep: 20, spice: 1, veg: false, egg: false, jain: false, allergens: ['Gluten', 'Eggs'], imageKey: 'ramen' },
    { name: 'Tantanmen (Spicy)', category: 'Ramen Bowls', price: 379, rating: 4.6, prep: 18, spice: 3, veg: false, egg: false, jain: false, allergens: ['Soy', 'Gluten', 'Peanuts'], imageKey: 'ramen' },
    { name: 'Veg Gyoza (5 pc)', category: 'Sides', price: 219, rating: 4.5, prep: 12, spice: 1, veg: true, egg: false, jain: false, allergens: ['Gluten', 'Soy'], imageKey: 'sushi' },
    { name: 'Chicken Gyoza (5 pc)', category: 'Sides', price: 249, rating: 4.6, prep: 14, spice: 1, veg: false, egg: false, jain: false, allergens: ['Gluten', 'Soy'], imageKey: 'sushi' },
    { name: 'Chashu Rice Bowl', category: 'Sides', price: 299, rating: 4.7, prep: 15, spice: 0, veg: false, egg: false, jain: false, allergens: ['Soy'], imageKey: 'ramen' },
    { name: 'Matcha Mochi', category: 'Desserts', price: 129, rating: 4.6, prep: 5, spice: 0, veg: true, egg: false, jain: true, allergens: ['Dairy'], imageKey: 'dessert' },
  ],
  Healthy: [
    { name: 'Jain Quinoa Salad', category: 'Salads & Bowls', price: 229, rating: 4.3, prep: 10, spice: 0, veg: true, egg: false, jain: true, allergens: [], imageKey: 'salad' },
    { name: 'Garden Buddha Bowl', category: 'Salads & Bowls', price: 269, rating: 4.4, prep: 12, spice: 0, veg: true, egg: false, jain: false, allergens: ['Sesame'], imageKey: 'salad' },
    { name: 'Grilled Chicken Bowl', category: 'Salads & Bowls', price: 299, rating: 4.6, prep: 15, spice: 1, veg: false, egg: false, jain: false, allergens: [], imageKey: 'salad' },
    { name: 'Egg Protein Bowl', category: 'Salads & Bowls', price: 259, rating: 4.5, prep: 12, spice: 0, veg: false, egg: true, jain: false, allergens: ['Eggs'], imageKey: 'salad' },
    { name: 'Paneer Salad Bowl', category: 'Salads & Bowls', price: 249, rating: 4.4, prep: 12, spice: 1, veg: true, egg: false, jain: false, allergens: ['Dairy'], imageKey: 'salad' },
    { name: 'Hummus Veg Wrap', category: 'Wraps', price: 219, rating: 4.4, prep: 10, spice: 1, veg: true, egg: false, jain: false, allergens: ['Gluten', 'Sesame'], imageKey: 'salad' },
    { name: 'Jain Sprouts Wrap', category: 'Wraps', price: 199, rating: 4.2, prep: 10, spice: 0, veg: true, egg: false, jain: true, allergens: ['Gluten'], imageKey: 'salad' },
    { name: 'Fruit Bowl', category: 'Desserts & Snacks', price: 179, rating: 4.5, prep: 6, spice: 0, veg: true, egg: false, jain: true, allergens: ['Tree nuts'], imageKey: 'dessert' },
    { name: 'Dark Choco Oats Jar', category: 'Desserts & Snacks', price: 199, rating: 4.6, prep: 5, spice: 0, veg: true, egg: false, jain: true, allergens: ['Dairy', 'Tree nuts'], imageKey: 'dessert' },
  ],
  Desserts: [
    { name: 'Molten Choco Lava', category: 'Signature Desserts', price: 149, rating: 4.8, prep: 6, spice: 0, veg: true, egg: false, jain: true, allergens: ['Dairy', 'Gluten'], imageKey: 'dessert' },
    { name: 'Eggless Truffle Pastry', category: 'Signature Desserts', price: 159, rating: 4.5, prep: 4, spice: 0, veg: true, egg: false, jain: true, allergens: ['Dairy', 'Gluten'], imageKey: 'dessert' },
    { name: 'Blueberry Cheesecake', category: 'Signature Desserts', price: 229, rating: 4.7, prep: 5, spice: 0, veg: true, egg: false, jain: true, allergens: ['Dairy', 'Gluten'], imageKey: 'dessert' },
    { name: 'Belgian Waffle', category: 'Signature Desserts', price: 199, rating: 4.6, prep: 8, spice: 0, veg: true, egg: false, jain: true, allergens: ['Gluten', 'Dairy'], imageKey: 'dessert' },
    { name: 'Brownie Sundae', category: 'Signature Desserts', price: 249, rating: 4.7, prep: 6, spice: 0, veg: true, egg: false, jain: true, allergens: ['Dairy', 'Tree nuts'], imageKey: 'dessert' },
    { name: 'Choco Thick Shake', category: 'Shakes', price: 179, rating: 4.6, prep: 4, spice: 0, veg: true, egg: false, jain: true, allergens: ['Dairy'], imageKey: 'dessert' },
    { name: 'Peanut Butter Shake', category: 'Shakes', price: 189, rating: 4.5, prep: 4, spice: 0, veg: true, egg: false, jain: true, allergens: ['Dairy', 'Peanuts'], imageKey: 'dessert' },
    { name: 'Kesariya Malai', category: 'Indian Sweets', price: 139, rating: 4.5, prep: 6, spice: 0, veg: true, egg: false, jain: true, allergens: ['Dairy'], imageKey: 'dessert' },
    { name: 'Royal Falooda', category: 'Indian Sweets', price: 169, rating: 4.6, prep: 8, spice: 0, veg: true, egg: false, jain: true, allergens: ['Tree nuts'], imageKey: 'dessert' },
  ],
}

function buildMenu(restaurant) {
  const template =
    templates[restaurant.cuisine] ?? templates['North Indian']

  const dishes = template.map((dish, index) => ({
    ...dish,
    id: `${restaurant.id}-${index + 1}`,
    image: IMG[dish.imageKey] ?? IMG.curry,
  }))

  const categories = [...new Set(dishes.map((dish) => dish.category))]

  return { categories, dishes }
}

const menusByRestaurant = Object.fromEntries(
  restaurants.map((restaurant) => [restaurant.id, buildMenu(restaurant)])
)

export function getMenu(restaurantId) {
  return menusByRestaurant[restaurantId] ?? null
}
