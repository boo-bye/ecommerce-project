import { create } from 'zustand'

export const useCartStore = create((set) => ({
  cartItems: [],

  addToCart: (product, spec) => set((state) => {
    const existing = state.cartItems.find(item => item.id === product.id && item.spec === spec)
    if (existing) {
      return {
        cartItems: state.cartItems.map(item =>
          item.id === product.id && item.spec === spec
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
    }
    return {
      cartItems: [...state.cartItems, { ...product, spec, quantity: 1 }]
    }
  }),

  removeFromCart: (productId, spec) => set((state) => ({
    cartItems: state.cartItems.filter(item => !(item.id === productId && item.spec === spec))
  })),

  updateQuantity: (productId, spec, quantity) => set((state) => ({
    cartItems: state.cartItems.map(item =>
      item.id === productId && item.spec === spec
        ? { ...item, quantity }
        : item
    )
  }))
}))
