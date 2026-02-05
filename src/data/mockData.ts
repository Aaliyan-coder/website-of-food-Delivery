export interface Restaurant {
  id: number;
  name: string;
  cuisine: string;
  rating: number;
  delivery_time: string;
  delivery_fee: string;
  min_order: string;
  image: string;
}

export interface Category {
  id: number;
  name: string;
  icon: string;
}

export interface MenuItem {
  id: number;
  restaurant_id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export const restaurants: Restaurant[] = [
  {
    id: 1,
    name: "Burger King",
    cuisine: "Fast Food, Burgers",
    rating: 4.5,
    delivery_time: "30-45 min",
    delivery_fee: "2.99",
    min_order: "10",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800"
  },
  {
    id: 2,
    name: "Pizza Hut",
    cuisine: "Pizza, Italian",
    rating: 4.3,
    delivery_time: "40-55 min",
    delivery_fee: "3.99",
    min_order: "15",
    image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=800"
  },
  {
    id: 3,
    name: "Sushi Master",
    cuisine: "Japanese, Sushi",
    rating: 4.7,
    delivery_time: "25-40 min",
    delivery_fee: "4.99",
    min_order: "20",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800"
  },
  {
    id: 4,
    name: "Biryani House",
    cuisine: "Pakistani, Indian",
    rating: 4.6,
    delivery_time: "35-50 min",
    delivery_fee: "2.49",
    min_order: "12",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800"
  },
  {
    id: 5,
    name: "Subway",
    cuisine: "Healthy, Sandwiches",
    rating: 4.2,
    delivery_time: "20-35 min",
    delivery_fee: "1.99",
    min_order: "8",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800"
  },
  {
    id: 6,
    name: "KFC",
    cuisine: "Fast Food, Chicken",
    rating: 4.4,
    delivery_time: "30-45 min",
    delivery_fee: "3.49",
    min_order: "10",
    image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=800"
  }
];

export const categories: Category[] = [
  { id: 1, name: 'All', icon: '🍽️' },
  { id: 2, name: 'Fast Food', icon: '🍔' },
  { id: 3, name: 'Pizza', icon: '🍕' },
  { id: 4, name: 'Sushi', icon: '🍣' },
  { id: 5, name: 'Indian', icon: '🍛' },
  { id: 6, name: 'Healthy', icon: '🥗' },
];

export const menuItems: MenuItem[] = [
  // ========== BURGER KING (ID: 1) - 12 items ==========
  {
    id: 1,
    restaurant_id: 1,
    name: "Whopper",
    description: "Flame-grilled beef patty with fresh veggies and mayo",
    price: 8.99,
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400",
    category: "Burgers"
  },
  {
    id: 2,
    restaurant_id: 1,
    name: "Double Whopper",
    description: "Two flame-grilled beef patties with fresh veggies",
    price: 11.99,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
    category: "Burgers"
  },
  {
    id: 3,
    restaurant_id: 1,
    name: "Bacon King",
    description: "Double beef with crispy bacon and cheese",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400",
    category: "Burgers"
  },
  {
    id: 4,
    restaurant_id: 1,
    name: "Chicken Royale",
    description: "Crispy chicken fillet with lettuce and mayo",
    price: 7.99,
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400",
    category: "Chicken"
  },
  {
    id: 5,
    restaurant_id: 1,
    name: "Spicy Chicken Sandwich",
    description: "Spicy crispy chicken with pickles and sauce",
    price: 8.49,
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400",
    category: "Chicken"
  },
  {
    id: 6,
    restaurant_id: 1,
    name: "Chicken Nuggets (8 pcs)",
    description: "Golden crispy chicken nuggets",
    price: 6.99,
    image: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=400",
    category: "Sides"
  },
  {
    id: 7,
    restaurant_id: 1,
    name: "French Fries (Large)",
    description: "Golden crispy fries seasoned with salt",
    price: 3.99,
    image: "https://images.unsplash.com/photo-1630384060421-cb20abe93a27?w=400",
    category: "Sides"
  },
  {
    id: 8,
    restaurant_id: 1,
    name: "Onion Rings",
    description: "Golden crispy onion rings",
    price: 3.99,
    image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=400",
    category: "Sides"
  },
  {
    id: 9,
    restaurant_id: 1,
    name: "Mozzarella Sticks",
    description: "Crispy mozzarella sticks with marinara sauce",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1548340748-37753e8a3d12?w=400",
    category: "Sides"
  },
  {
    id: 10,
    restaurant_id: 1,
    name: "Chocolate Shake",
    description: "Creamy chocolate milkshake topped with whipped cream",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400",
    category: "Drinks"
  },
  {
    id: 11,
    restaurant_id: 1,
    name: "Vanilla Shake",
    description: "Classic vanilla milkshake",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=400",
    category: "Drinks"
  },
  {
    id: 12,
    restaurant_id: 1,
    name: "Apple Pie",
    description: "Warm apple pie with cinnamon",
    price: 2.99,
    image: "https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?w=400",
    category: "Desserts"
  },

  // ========== PIZZA HUT (ID: 2) - 12 items ==========
  {
    id: 21,
    restaurant_id: 2,
    name: "Pepperoni Pizza (Large)",
    description: "Classic pepperoni with mozzarella cheese",
    price: 16.99,
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400",
    category: "Pizza"
  },
  {
    id: 22,
    restaurant_id: 2,
    name: "Margherita Pizza",
    description: "Fresh tomatoes, mozzarella, and basil",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=400",
    category: "Pizza"
  },
  {
    id: 23,
    restaurant_id: 2,
    name: "Supreme Pizza",
    description: "Pepperoni, sausage, peppers, onions, olives",
    price: 18.99,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
    category: "Pizza"
  },
  {
    id: 24,
    restaurant_id: 2,
    name: "BBQ Chicken Pizza",
    description: "Grilled chicken, BBQ sauce, onions and cilantro",
    price: 17.99,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400",
    category: "Pizza"
  },
  {
    id: 25,
    restaurant_id: 2,
    name: "Hawaiian Pizza",
    description: "Ham and pineapple with mozzarella",
    price: 15.99,
    image: "https://images.unsplash.com/photo-1565567876390-136098144e90?w=400",
    category: "Pizza"
  },
  {
    id: 26,
    restaurant_id: 2,
    name: "Meat Lovers Pizza",
    description: "Pepperoni, ham, sausage, bacon, beef",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1520201163981-8cc95007dd2a?w=400",
    category: "Pizza"
  },
  {
    id: 27,
    restaurant_id: 2,
    name: "Cheese Stuffed Crust Pizza",
    description: "Mozzarella stuffed in the crust",
    price: 20.99,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400",
    category: "Pizza"
  },
  {
    id: 28,
    restaurant_id: 2,
    name: "Breadsticks",
    description: "Fresh baked breadsticks with garlic butter",
    price: 5.99,
    image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=400",
    category: "Sides"
  },
  {
    id: 29,
    restaurant_id: 2,
    name: "Wings (10 pcs)",
    description: "Spicy buffalo wings with ranch dip",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400",
    category: "Wings"
  },
  {
    id: 30,
    restaurant_id: 2,
    name: "Cinnamon Rolls",
    description: "Sweet cinnamon rolls with icing",
    price: 6.99,
    image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=400",
    category: "Desserts"
  },
  {
    id: 31,
    restaurant_id: 2,
    name: "Chocolate Lava Cake",
    description: "Warm chocolate cake with molten center",
    price: 5.99,
    image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400",
    category: "Desserts"
  },
  {
    id: 32,
    restaurant_id: 2,
    name: "2-Liter Soda",
    description: "Choice of Coke, Diet Coke, or Sprite",
    price: 3.99,
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400",
    category: "Drinks"
  },

  // ========== SUSHI MASTER (ID: 3) - 12 items ==========
  {
    id: 41,
    restaurant_id: 3,
    name: "Salmon Nigiri (2 pcs)",
    description: "Fresh salmon over seasoned rice",
    price: 6.99,
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400",
    category: "Sushi"
  },
  {
    id: 42,
    restaurant_id: 3,
    name: "Tuna Nigiri (2 pcs)",
    description: "Premium tuna over seasoned rice",
    price: 8.99,
    image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=400",
    category: "Sushi"
  },
  {
    id: 43,
    restaurant_id: 3,
    name: "California Roll (8 pcs)",
    description: "Crab, avocado, cucumber, tobiko",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1559410545-0bdcd187e0a6?w=400",
    category: "Rolls"
  },
  {
    id: 44,
    restaurant_id: 3,
    name: "Dragon Roll",
    description: "Eel and cucumber topped with avocado and eel sauce",
    price: 15.99,
    image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=400",
    category: "Rolls"
  },
  {
    id: 45,
    restaurant_id: 3,
    name: "Spicy Tuna Roll",
    description: "Fresh tuna with spicy mayo and cucumber",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=400",
    category: "Rolls"
  },
  {
    id: 46,
    restaurant_id: 3,
    name: "Rainbow Roll",
    description: "California roll topped with assorted sashimi",
    price: 16.99,
    image: "https://images.unsplash.com/photo-1617196034183-421b4917c92d?w=400",
    category: "Rolls"
  },
  {
    id: 47,
    restaurant_id: 3,
    name: "Salmon Sashimi (5 pcs)",
    description: "Fresh sliced salmon",
    price: 13.99,
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400",
    category: "Sashimi"
  },
  {
    id: 48,
    restaurant_id: 3,
    name: "Miso Soup",
    description: "Traditional Japanese soup with tofu and seaweed",
    price: 3.99,
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400",
    category: "Soup"
  },
  {
    id: 49,
    restaurant_id: 3,
    name: "Edamame",
    description: "Steamed soybeans with sea salt",
    price: 5.99,
    image: "https://images.unsplash.com/photo-1541363111435-5c1b7d867904?w=400",
    category: "Appetizers"
  },
  {
    id: 50,
    restaurant_id: 3,
    name: "Gyoza (6 pcs)",
    description: "Pan-fried pork dumplings",
    price: 7.99,
    image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400",
    category: "Appetizers"
  },
  {
    id: 51,
    restaurant_id: 3,
    name: "Tempura Shrimp (4 pcs)",
    description: "Crispy battered shrimp with dipping sauce",
    price: 9.99,
    image: "https://images.unsplash.com/photo-1585059895524-72359e06138a?w=400",
    category: "Appetizers"
  },
  {
    id: 52,
    restaurant_id: 3,
    name: "Green Tea Ice Cream",
    description: "Matcha flavored ice cream",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400",
    category: "Desserts"
  },

  // ========== BIRYANI HOUSE (ID: 4) - 12 items ==========
  {
    id: 61,
    restaurant_id: 4,
    name: "Chicken Biryani",
    description: "Aromatic basmati rice with spiced chicken and saffron",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400",
    category: "Biryani"
  },
  {
    id: 62,
    restaurant_id: 4,
    name: "Lamb Biryani",
    description: "Tender lamb with fragrant rice and caramelized onions",
    price: 17.99,
    image: "https://images.unsplash.com/photo-1631515243349-e0cb6756a3b4?w=400",
    category: "Biryani"
  },
  {
    id: 63,
    restaurant_id: 4,
    name: "Vegetable Biryani",
    description: "Mixed vegetables with aromatic spices",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400",
    category: "Biryani"
  },
  {
    id: 64,
    restaurant_id: 4,
    name: "Butter Chicken",
    description: "Creamy tomato curry with tender chicken pieces",
    price: 15.99,
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400",
    category: "Curry"
  },
  {
    id: 65,
    restaurant_id: 4,
    name: "Palak Paneer",
    description: "Spinach curry with fresh cottage cheese",
    price: 13.99,
    image: "https://images.unsplash.com/photo-1606471191009-63994c53433b?w=400",
    category: "Curry"
  },
  {
    id: 66,
    restaurant_id: 4,
    name: "Tandoori Chicken",
    description: "Yogurt marinated chicken roasted in tandoor",
    price: 16.99,
    image: "https://images.unsplash.com/photo-1603893662172-99ed1ca31e4d?w=400",
    category: "Tandoor"
  },
  {
    id: 67,
    restaurant_id: 4,
    name: "Garlic Naan (2 pcs)",
    description: "Fresh tandoori bread with garlic and butter",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400",
    category: "Bread"
  },
  {
    id: 68,
    restaurant_id: 4,
    name: "Butter Naan",
    description: "Soft tandoori bread brushed with butter",
    price: 3.99,
    image: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?w=400",
    category: "Bread"
  },
  {
    id: 69,
    restaurant_id: 4,
    name: "Vegetable Samosa (4 pcs)",
    description: "Crispy pastries filled with spiced potatoes and peas",
    price: 6.99,
    image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd1?w=400",
    category: "Appetizers"
  },
  {
    id: 70,
    restaurant_id: 4,
    name: "Chicken Tikka",
    description: "Boneless chicken pieces marinated and grilled",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400",
    category: "Tandoor"
  },
  {
    id: 71,
    restaurant_id: 4,
    name: "Dal Makhani",
    description: "Creamy black lentils slow cooked overnight",
    price: 11.99,
    image: "https://images.unsplash.com/photo-1626202158825-3c5f7d8e74b1?w=400",
    category: "Curry"
  },
  {
    id: 72,
    restaurant_id: 4,
    name: "Mango Lassi",
    description: "Sweet yogurt drink with fresh mango pulp",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=400",
    category: "Drinks"
  },

  // ========== SUBWAY (ID: 5) - 10 items ==========
  {
    id: 81,
    restaurant_id: 5,
    name: "Italian BMT Footlong",
    description: "Genoa salami, pepperoni, ham and provolone cheese",
    price: 11.99,
    image: "https://images.unsplash.com/photo-1553909489-cd47e3b4430b?w=400",
    category: "Subs"
  },
  {
    id: 82,
    restaurant_id: 5,
    name: "Chicken Teriyaki",
    description: "Sweet onion teriyaki chicken with fresh veggies",
    price: 10.99,
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400",
    category: "Subs"
  },
  {
    id: 83,
    restaurant_id: 5,
    name: "Turkey Breast",
    description: "Sliced turkey breast with fresh vegetables",
    price: 9.99,
    image: "https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?w=400",
    category: "Subs"
  },
  {
    id: 84,
    restaurant_id: 5,
    name: "Tuna Sub",
    description: "Flaked tuna mixed with creamy mayo",
    price: 9.99,
    image: "https://images.unsplash.com/photo-1550507992-eb63ff018a2b?w=400",
    category: "Subs"
  },
  {
    id: 85,
    restaurant_id: 5,
    name: "Veggie Delite",
    description: "Fresh lettuce, tomatoes, cucumbers, peppers and onions",
    price: 8.99,
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400",
    category: "Subs"
  },
  {
    id: 86,
    restaurant_id: 5,
    name: "Meatball Marinara",
    description: "Italian meatballs in marinara sauce with cheese",
    price: 10.99,
    image: "https://images.unsplash.com/photo-1562951774-6395b4423e0c?w=400",
    category: "Subs"
  },
  {
    id: 87,
    restaurant_id: 5,
    name: "Steak & Cheese",
    description: "Steak with melted cheese and vegetables",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1612392062126-2f3db5023f3e?w=400",
    category: "Subs"
  },
  {
    id: 88,
    restaurant_id: 5,
    name: "Chocolate Chip Cookie",
    description: "Fresh baked cookie with chocolate chips",
    price: 2.49,
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400",
    category: "Desserts"
  },
  {
    id: 89,
    restaurant_id: 5,
    name: "White Macadamia Cookie",
    description: "Sweet cookie with macadamia nuts",
    price: 2.49,
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400",
    category: "Desserts"
  },
  {
    id: 90,
    restaurant_id: 5,
    name: "Fountain Drink",
    description: "Free refills on fountain drinks",
    price: 2.99,
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400",
    category: "Drinks"
  },

  // ========== KFC (ID: 6) - 12 items ==========
  {
    id: 101,
    restaurant_id: 6,
    name: "Original Recipe Chicken (2 pcs)",
    description: "Our famous fried chicken with secret herbs and spices",
    price: 8.99,
    image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400",
    category: "Chicken"
  },
  {
    id: 102,
    restaurant_id: 6,
    name: "Extra Crispy Chicken (2 pcs)",
    description: "Extra crispy coating for extra crunch",
    price: 9.49,
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400",
    category: "Chicken"
  },
  {
    id: 103,
    restaurant_id: 6,
    name: "Chicken Bucket (8 pcs)",
    description: "Family bucket with 8 pieces of chicken",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=400",
    category: "Buckets"
  },
  {
    id: 104,
    restaurant_id: 6,
    name: "Zinger Burger",
    description: "Crispy chicken fillet with spicy coating",
    price: 7.99,
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400",
    category: "Sandwiches"
  },
  {
    id: 105,
    restaurant_id: 6,
    name: "Chicken Tenders (3 pcs)",
    description: "Crispy chicken tenders with dipping sauce",
    price: 6.99,
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=400",
    category: "Chicken"
  },
  {
    id: 106,
    restaurant_id: 6,
    name: "Popcorn Chicken Large",
    description: "Bite-sized crispy chicken pieces",
    price: 7.99,
    image: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=400",
    category: "Chicken"
  },
  {
    id: 107,
    restaurant_id: 6,
    name: "Hot Wings (8 pcs)",
    description: "Spicy buffalo wings with ranch dipping sauce",
    price: 11.99,
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400",
    category: "Wings"
  },
  {
    id: 108,
    restaurant_id: 6,
    name: "Mashed Potatoes with Gravy",
    description: "Creamy mashed potatoes with savory gravy",
    price: 3.99,
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400",
    category: "Sides"
  },
  {
    id: 109,
    restaurant_id: 6,
    name: "Coleslaw",
    description: "Creamy cabbage and carrot salad",
    price: 2.99,
    image: "https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?w=400",
    category: "Sides"
  },
  {
    id: 110,
    restaurant_id: 6,
    name: "Biscuits (4 pcs)",
    description: "Fluffy buttermilk biscuits",
    price: 4.49,
    image: "https://images.unsplash.com/photo-1546552356-3fae876a61ca?w=400",
    category: "Sides"
  },
  {
    id: 111,
    restaurant_id: 6,
    name: "Mac & Cheese",
    description: "Creamy macaroni and cheese",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?w=400",
    category: "Sides"
  },
  {
    id: 112,
    restaurant_id: 6,
    name: "Chocolate Cake",
    description: "Decadent chocolate layer cake",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400",
    category: "Desserts"
  }
];

// Helper functions
export const getMenuByRestaurantId = (restaurantId: number): MenuItem[] => {
  return menuItems.filter(item => item.restaurant_id === restaurantId);
};

export const getRestaurantById = (id: number): Restaurant | undefined => {
  return restaurants.find(r => r.id === id);
};