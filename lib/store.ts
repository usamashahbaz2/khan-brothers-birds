"use client"

import { create } from "zustand"
import type { User, CartItem, Bird, Shop } from "./types"
import { mockUsers } from "./mock-data"

interface AppState {
  // Auth
  currentUser: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => boolean
  logout: () => void
  switchRole: (role: "admin" | "shop_owner" | "customer") => void

  // Cart
  cart: CartItem[]
  addToCart: (bird: Bird, shop: Shop) => void
  removeFromCart: (birdId: string) => void
  updateCartQuantity: (birdId: string, quantity: number) => void
  clearCart: () => void
  getCartTotal: () => number
}

export const useAppStore = create<AppState>((set, get) => ({
  // Auth State
  currentUser: null,
  isAuthenticated: false,

  login: (email: string, password: string) => {
    // Demo login - find user by email
    const user = mockUsers.find((u) => u.email === email)
    if (user) {
      set({ currentUser: user, isAuthenticated: true })
      return true
    }
    return false
  },

  logout: () => {
    set({ currentUser: null, isAuthenticated: false, cart: [] })
  },

  // Quick role switch for demo purposes
  switchRole: (role) => {
    const user = mockUsers.find((u) => u.role === role)
    if (user) {
      set({ currentUser: user, isAuthenticated: true })
    }
  },

  // Cart State
  cart: [],

  addToCart: (bird, shop) => {
    const { cart } = get()
    const existingItem = cart.find((item) => item.bird.id === bird.id)

    if (existingItem) {
      set({
        cart: cart.map((item) =>
          item.bird.id === bird.id ? { ...item, quantity: Math.min(item.quantity + 1, bird.quantity) } : item,
        ),
      })
    } else {
      set({ cart: [...cart, { bird, shop, quantity: 1 }] })
    }
  },

  removeFromCart: (birdId) => {
    set({ cart: get().cart.filter((item) => item.bird.id !== birdId) })
  },

  updateCartQuantity: (birdId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(birdId)
      return
    }
    set({
      cart: get().cart.map((item) =>
        item.bird.id === birdId ? { ...item, quantity: Math.min(quantity, item.bird.quantity) } : item,
      ),
    })
  },

  clearCart: () => {
    set({ cart: [] })
  },

  getCartTotal: () => {
    return get().cart.reduce((total, item) => total + item.bird.price * item.quantity, 0)
  },
}))
