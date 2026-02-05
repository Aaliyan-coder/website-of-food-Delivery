import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  restaurantId: number;
  restaurantName: string;
  image?: string;
}

interface CartStore {
  items: CartItem[];
  total: number;
  itemCount: number;
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      total: 0,
      itemCount: 0,
      
      addItem: (item) => {
        const currentItems = get().items;
        const existingItem = currentItems.find((i) => i.id === item.id);
        
        let newItems;
        if (existingItem) {
          newItems = currentItems.map((i) =>
            i.id === item.id
              ? { ...i, quantity: i.quantity + (item.quantity || 1) }
              : i
          );
        } else {
          newItems = [...currentItems, { ...item as CartItem, quantity: item.quantity || 1 }];
        }
        
        const newTotal = newItems.reduce((sum, i) => sum + (i.price * i.quantity), 0);
        const newCount = newItems.reduce((sum, i) => sum + i.quantity, 0);
        set({ items: newItems, total: newTotal, itemCount: newCount });
      },
      
      removeItem: (id) => {
        const newItems = get().items.filter((i) => i.id !== id);
        const newTotal = newItems.reduce((sum, i) => sum + (i.price * i.quantity), 0);
        const newCount = newItems.reduce((sum, i) => sum + i.quantity, 0);
        set({ items: newItems, total: newTotal, itemCount: newCount });
      },
      
      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }
        const newItems = get().items.map((i) =>
          i.id === id ? { ...i, quantity } : i
        );
        const newTotal = newItems.reduce((sum, i) => sum + (i.price * i.quantity), 0);
        const newCount = newItems.reduce((sum, i) => sum + i.quantity, 0);
        set({ items: newItems, total: newTotal, itemCount: newCount });
      },
      
      clearCart: () => set({ items: [], total: 0, itemCount: 0 }),
      
      getTotalItems: () => {
        return get().items.reduce((sum, i) => sum + i.quantity, 0);
      },
      
      getTotalPrice: () => {
        return get().items.reduce((sum, i) => sum + (i.price * i.quantity), 0);
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);