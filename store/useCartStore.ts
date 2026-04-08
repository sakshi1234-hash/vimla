import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Dish, CartItem } from '../types';

interface CartState {
  items: CartItem[];
  lastOrderId: string | null;
  addItem: (dish: Dish) => void;
  removeItem: (dishId: string) => void;
  updateQuantity: (dishId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
  setLastOrderId: (id: string | null) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      lastOrderId: null,
      addItem: (dish) => {
        const currentItems = get().items;
        const existingItem = currentItems.find((item) => item.id === dish.id);

        if (existingItem) {
          set({
            items: currentItems.map((item) =>
              item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
            ),
          });
        } else {
          set({ items: [...currentItems, { ...dish, quantity: 1 }] });
        }
      },
      removeItem: (dishId) => {
        set({ items: get().items.filter((item) => item.id !== dishId) });
      },
      updateQuantity: (dishId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(dishId);
          return;
        }
        set({
          items: get().items.map((item) =>
            item.id === dishId ? { ...item, quantity } : item
          ),
        });
      },
      clearCart: () => set({ items: [] }),
      getTotalPrice: () => {
        return get().items.reduce((total, item) => total + item.price * item.quantity, 0);
      },
      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },
      setLastOrderId: (id) => set({ lastOrderId: id }),
    }),
    {
      name: 'cart-storage',
    }
  )
);
