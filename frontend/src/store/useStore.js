import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useStore = create(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      isCartOpen: false,
      toggleCartDrawer: (isOpen) => set({ isCartOpen: isOpen }),
      addToCart: (product, qty, size) => set((state) => {
        const existItem = state.cart.find((x) => x.product.id === product.id && x.size === size);
        if (existItem) {
          return {
            cart: state.cart.map((x) =>
              x.product.id === existItem.product.id && x.size === existItem.size ? { ...x, qty: x.qty + qty } : x
            ),
          };
        } else {
          return { cart: [...state.cart, { product, qty, size }] };
        }
      }),
      removeFromCart: (productId, size) => set((state) => ({
        cart: state.cart.filter((x) => !(x.product.id === productId && x.size === size)),
      })),
      toggleWishlist: (product) => set((state) => {
        const isWishlisted = state.wishlist.some(p => p.id === product.id);
        if (isWishlisted) {
           return { wishlist: state.wishlist.filter(p => p.id !== product.id) };
        } else {
           return { wishlist: [...state.wishlist, product] };
        }
      }),
      clearCart: () => set({ cart: [] }),
      cartCount: () => get().cart.reduce((acc, item) => acc + item.qty, 0),
    }),
    {
      name: 'stitch-store-storage',
    }
  )
);
