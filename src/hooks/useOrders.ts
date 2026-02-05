import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

const API_URL = "http://localhost:3001/api";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  restaurantId: number;
  restaurantName: string;
}

interface OrderData {
  userId?: number;
  items: CartItem[];
  totalAmount: number;
  deliveryAddress?: string;
}

export const useCreateOrder = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (orderData: OrderData) => {
      const { data } = await axios.post(`${API_URL}/orders`, orderData);
      return data;
    },
    onSuccess: () => {
      // Invalidate orders cache if you have one
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
};