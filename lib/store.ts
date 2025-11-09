import { create } from 'zustand'
import { Game } from './data'

interface CartItem {
  game: Game
  quantity: number
}

interface User {
  id: string
  email: string
  name: string
  library: string[] // Game IDs
}

interface AppState {
  cart: CartItem[]
  user: User | null
  addToCart: (game: Game) => void
  removeFromCart: (gameId: string) => void
  clearCart: () => void
  setUser: (user: User | null) => void
  addToLibrary: (gameId: string) => void
  isInLibrary: (gameId: string) => boolean
}

export const useStore = create<AppState>((set, get) => ({
  cart: [],
  user: null,
  addToCart: (game) => {
    const cart = get().cart
    const existingItem = cart.find(item => item.game.id === game.id)
    if (existingItem) {
      set({
        cart: cart.map(item =>
          item.game.id === game.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      })
    } else {
      set({ cart: [...cart, { game, quantity: 1 }] })
    }
  },
  removeFromCart: (gameId) => {
    set({ cart: get().cart.filter(item => item.game.id !== gameId) })
  },
  clearCart: () => set({ cart: [] }),
  setUser: (user) => set({ user }),
  addToLibrary: (gameId) => {
    const user = get().user
    if (user && !user.library.includes(gameId)) {
      set({
        user: {
          ...user,
          library: [...user.library, gameId],
        },
      })
    }
  },
  isInLibrary: (gameId) => {
    const user = get().user
    return user ? user.library.includes(gameId) : false
  },
}))

