import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const API_URL = "http://localhost:3001/api";

export interface Restaurant {
  id: number;
  name: string;
  cuisine: string;
  rating: number;
  min_order: string;
  image?: string;
  banner?: string;
  menu: MenuItem[];
}

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image?: string;
}

export interface Category {
  id: number;
  name: string;
  icon: string;
}

// Fix 1: Accept arguments that you're passing in App.tsx
export const useRestaurants = (category?: string, search?: string) => {
  return useQuery<Restaurant[]>({
    queryKey: ["restaurants", category, search],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (category && category !== 'All') params.append('category', category);
      if (search) params.append('search', search);
      
      const { data } = await axios.get(`${API_URL}/restaurants?${params}`);
      return data;
    },
  });
};

// Fix 2: Accept number (not string) since you're using number IDs
export const useRestaurant = (id: number | undefined) => {
  return useQuery<Restaurant>({
    queryKey: ["restaurant", id],
    queryFn: async () => {
      const { data } = await axios.get(`${API_URL}/restaurants/${id}`);
      return data;
    },
    enabled: !!id && id > 0, // Only run if valid ID
  });
};

export const useCategories = () => {
  return useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: async () => {
      const { data } = await axios.get(`${API_URL}/categories`);
      return data;
    },
  });
};