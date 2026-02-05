import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Order, OrderStatus, CartItem, Address, Restaurant } from '@/types';
import { mockOrders } from '@/data/mockData';

interface OrderState {
  orders: Order[];
  currentOrder: Order | null;
  createOrder: (items: CartItem[], restaurant: Restaurant, deliveryAddress: Address, totalAmount: number, deliveryFee: number) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  getOrderById: (orderId: string) => Order | undefined;
  getUserOrders: (userId: string) => Order[];
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: mockOrders,
      currentOrder: null,

      createOrder: (items, restaurant, deliveryAddress, totalAmount, deliveryFee) => {
        const newOrder: Order = {
          id: `ORD-${Date.now()}`,
          userId: '1',
          restaurant,
          items: [...items],
          totalAmount,
          deliveryFee,
          status: 'pending',
          createdAt: new Date().toISOString(),
          estimatedDelivery: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
          deliveryAddress,
        };
        
        set(state => ({
          orders: [newOrder, ...state.orders],
          currentOrder: newOrder,
        }));
        
        // Simulate order status updates
        setTimeout(() => {
          get().updateOrderStatus(newOrder.id, 'confirmed');
        }, 5000);
        
        setTimeout(() => {
          get().updateOrderStatus(newOrder.id, 'preparing');
        }, 15000);
        
        setTimeout(() => {
          get().updateOrderStatus(newOrder.id, 'out_for_delivery');
        }, 30000);
        
        setTimeout(() => {
          get().updateOrderStatus(newOrder.id, 'delivered');
        }, 45000);
        
        return newOrder;
      },

      updateOrderStatus: (orderId, status) => {
        set(state => ({
          orders: state.orders.map(order =>
            order.id === orderId ? { ...order, status } : order
          ),
          currentOrder: state.currentOrder?.id === orderId 
            ? { ...state.currentOrder, status } 
            : state.currentOrder,
        }));
      },

      getOrderById: (orderId) => {
        return get().orders.find(order => order.id === orderId);
      },

      getUserOrders: (userId) => {
        return get().orders.filter(order => order.userId === userId);
      },
    }),
    {
      name: 'order-storage',
    }
  )
);
