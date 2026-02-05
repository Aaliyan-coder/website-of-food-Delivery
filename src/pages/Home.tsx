export interface Restaurant {
  id: number;
  name: string;
  cuisine: string;
  rating: number;
  delivery_time: string;
  delivery_fee: number;
  min_order: number;
  image: string;
}

export const restaurants: Restaurant[] = [
  {
    id: 1,
    name: "Burger King",
    cuisine: "Fast Food, Burgers",
    rating: 4.5,
    delivery_time: "30-45 min",
    delivery_fee: 50,
    min_order: 200,
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500"
  },
  {
    id: 2,
    name: "Pizza Hut",
    cuisine: "Pizza, Italian",
    rating: 4.3,
    delivery_time: "40-55 min",
    delivery_fee: 60,
    min_order: 300,
    image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=500"
  },
  {
    id: 3,
    name: "Sushi Master",
    cuisine: "Japanese, Sushi",
    rating: 4.7,
    delivery_time: "25-40 min",
    delivery_fee: 80,
    min_order: 500,
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500"
  },
  {
    id: 4,
    name: "Local Biryani House",
    cuisine: "Pakistani, Rice",
    rating: 4.6,
    delivery_time: "35-50 min",
    delivery_fee: 40,
    min_order: 150,
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500"
  },
  {
    id: 5,
    name: "Subway",
    cuisine: "Sandwiches, Healthy",
    rating: 4.2,
    delivery_time: "20-35 min",
    delivery_fee: 30,
    min_order: 100,
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=500"
  },
  {
    id: 6,
    name: "KFC",
    cuisine: "Fried Chicken, Fast Food",
    rating: 4.4,
    delivery_time: "30-45 min",
    delivery_fee: 50,
    min_order: 250,
    image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=500"
  }
];

export interface MenuItemType {
  id: number;
  restaurant_id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export const menuItems: MenuItemType[] = [
  {
    id: 1,
    restaurant_id: 1,
    name: "Whopper",
    description: "Flame-grilled beef patty with fresh veggies",
    price: 650,
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500",
    category: "Burgers"
  },
  {
    id: 2,
    restaurant_id: 1,
    name: "Chicken Fries",
    description: "Crispy chicken fries with dipping sauce",
    price: 450,
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=500",
    category: "Sides"
  }
];