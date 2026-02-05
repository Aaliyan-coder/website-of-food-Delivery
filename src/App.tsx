import { useState, useMemo } from 'react';  // Add useMemo here
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { Search, ShoppingBag, X, User, LogOut, Package } from 'lucide-react';
import { toast, Toaster } from 'sonner';
import { useCartStore } from "./store/cartStore";
import { useAuthStore, fetchWithAuth } from "./store/authStore";
import { Auth } from "./components/ui/Auth";
import { Orders } from "./components/ui/Orders";
import { restaurants, categories, menuItems } from "./data/mockData";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      refetchOnWindowFocus: false,
    },
  },
});

// Types from mock data
interface Restaurant {
  id: number;
  name: string;
  cuisine: string;
  rating: number;
  delivery_time: string;
  delivery_fee: string;
  min_order: string;
  image: string;
}

interface Category {
  id: number;
  name: string;
  icon: string;
}

interface MenuItem {
  id: number;
  restaurant_id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

function CartSummary({ onClose }: { onClose?: () => void }) {
  const { items, total, clearCart } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const [checkingOut, setCheckingOut] = useState(false);

  const handleCheckout = async () => {
    if (items.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    if (!isAuthenticated) {
      toast.error("Please login first!");
      return;
    }

    setCheckingOut(true);
    
    // Simulate API call since we're using mock data
    setTimeout(() => {
      toast.success(`Order placed successfully! Total: $${total.toFixed(2)}`);
      clearCart();
      onClose?.();
      setCheckingOut(false);
    }, 1000);
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-8 text-gray-400">
        <ShoppingBag className="w-12 h-12 mx-auto mb-2 opacity-30" />
        <p>Your cart is empty</p>
        <p className="text-sm mt-1">Add items to get started</p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between py-2 border-b border-gray-50">
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm text-gray-800 truncate">{item.name}</p>
              <p className="text-xs text-gray-500">{item.restaurantName}</p>
            </div>
            <div className="flex items-center space-x-2 ml-4">
              <span className="text-sm text-gray-500">x{item.quantity}</span>
              <span className="text-sm font-medium text-gray-600">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="border-t border-gray-200 pt-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-600">Items ({items.length})</span>
          <span className="text-gray-800">${total.toFixed(2)}</span>
        </div>
        <div className="flex justify-between items-center mb-4 text-lg font-bold">
          <span>Total</span>
          <span className="text-[#D70F64]">${total.toFixed(2)}</span>
        </div>
        <button 
          onClick={handleCheckout}
          disabled={checkingOut}
          className="w-full py-3 bg-[#D70F64] text-white rounded-xl font-bold hover:bg-[#b50d53] transition-all shadow-lg disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {checkingOut ? 'Processing...' : `Place Order • $${total.toFixed(2)}`}
        </button>
      </div>
    </>
  );
}

function RestaurantCard({ restaurant, onClick }: { restaurant: Restaurant; onClick?: () => void }) {
  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all cursor-pointer group border border-gray-100"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
          <span className="text-yellow-500">★</span>
          <span className="font-bold text-sm">{restaurant.rating}</span>
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-bold text-xl text-gray-800 mb-1">{restaurant.name}</h3>
        <p className="text-gray-500 text-sm mb-3">{restaurant.cuisine}</p>
        
        <div className="flex items-center gap-4 text-sm text-gray-600 border-t border-gray-100 pt-3">
          <div className="flex items-center gap-1">
            <span className="text-[#D70F64]">🕐</span>
            <span className="font-medium">{restaurant.delivery_time}</span>
          </div>
          <span className="text-gray-300">|</span>
          <span>${restaurant.delivery_fee} delivery</span>
        </div>
        
        <div className="mt-2 text-xs text-gray-500">
          Min. order ${restaurant.min_order}
        </div>
      </div>
    </div>
  );
}

function MenuItemCard({ item, restaurantName, restaurantId }: { item: MenuItem; restaurantName: string; restaurantId: number }) {
  const { addItem } = useCartStore();

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4 hover:shadow-md transition-shadow">
      <img 
        src={item.image || 'https://via.placeholder.com/400'} 
        alt={item.name} 
        className="w-24 h-24 object-cover rounded-lg shrink-0"
      />
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start">
            <h3 className="font-bold text-lg text-gray-800">{item.name}</h3>
            <span className="font-bold text-[#D70F64]">${item.price.toFixed(2)}</span>
          </div>
          <p className="text-gray-500 text-sm mt-1 line-clamp-2">{item.description}</p>
        </div>
        
        <div className="flex justify-between items-center mt-3">
          <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">
            {item.category}
          </span>
          <button
            onClick={() => addItem({
              id: item.id,
              name: item.name,
              price: item.price,
              restaurantId: restaurantId,
              restaurantName: restaurantName,
              image: item.image,
              quantity: 1
            })}
            className="flex items-center gap-1 bg-[#D70F64] text-white px-4 py-2 rounded-lg hover:bg-[#b50d53] transition-colors text-sm font-medium"
          >
            <span>+</span>
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

function AppContent() {
  const [view, setView] = useState<'home' | 'restaurant' | 'orders'>('home');
  const [selectedRestaurantId, setSelectedRestaurantId] = useState<number | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  const { items, itemCount } = useCartStore();
  const { isAuthenticated, user, logout } = useAuthStore();

  // Filter restaurants using mock data
  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((restaurant) => {
      const matchesCategory = selectedCategory === 'All' || restaurant.cuisine.includes(selectedCategory);
      const matchesSearch = restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Get selected restaurant and its menu from mock data
  const selectedRestaurant = useMemo(() => {
    return restaurants.find(r => r.id === selectedRestaurantId);
  }, [selectedRestaurantId]);

  const restaurantMenuItems = useMemo(() => {
    return menuItems.filter(item => item.restaurant_id === selectedRestaurantId);
  }, [selectedRestaurantId]);

  const openRestaurant = (id: number) => {
    setSelectedRestaurantId(id);
    setView('restaurant');
    window.scrollTo(0, 0);
  };

  const goHome = () => {
    setView('home');
    setSelectedRestaurantId(null);
  };

  if (!isAuthenticated) {
    return <Auth />;
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            onClick={goHome}
            className="flex items-center gap-2 cursor-pointer"
          >
            <img 
              src="https://plus.unsplash.com/premium_vector-1720649830313-3522876ae9cb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Zm9vZCUyMGRlbGl2ZXJ5fGVufDB8fDB8fHww" 
              alt="Food Delivery Logo" 
              className="w-10 h-10 object-contain"
            />
            <span className="text-[#D70F64] font-bold text-xl">foodDelivery</span>
          </div>
          
          <div className="flex items-center gap-4">
            {user && (
              <span className="text-sm text-gray-600 hidden md:block">
                Hello, {user.name}
              </span>
            )}
            
            <button 
              onClick={() => setView('orders')}
              className={`p-2 rounded-full transition-colors ${view === 'orders' ? 'bg-gray-100 text-[#D70F64]' : 'hover:bg-gray-100'}`}
              title="My Orders"
            >
              <Package className="w-6 h-6" />
            </button>

            <button 
              onClick={() => setIsCartOpen(true)}
              className="p-2 hover:bg-gray-100 rounded-full relative"
            >
              <ShoppingBag className="w-6 h-6" />
              {itemCount > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 bg-[#D70F64] text-white text-xs rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>

            <button 
              onClick={logout}
              className="p-2 hover:bg-gray-100 rounded-full text-gray-600"
              title="Logout"
            >
              <LogOut className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {view === 'home' && (
        <>
          <div className="bg-[#D70F64] text-white py-12 px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Food & groceries delivery
              </h1>
              <p className="text-lg opacity-90 mb-8">
                Your favorite restaurants and shops, delivered to your door
              </p>
              
              <div className="relative max-w-2xl mx-auto">
                <input
                  type="text"
                  placeholder="Search for restaurants, cuisines..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-6 py-4 rounded-full text-gray-800 shadow-lg focus:outline-none focus:ring-4 focus:ring-pink-300"
                />
                <button className="absolute right-2 top-2 bg-[#D70F64] text-white p-2.5 rounded-full border-2 border-white">
                  <Search size={20} />
                </button>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex overflow-x-auto space-x-4 pb-4 scrollbar-hide">
              {categories.map((category: Category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.name)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-full whitespace-nowrap transition-all ${
                    selectedCategory === category.name
                      ? 'bg-[#D70F64] text-white shadow-lg'
                      : 'bg-white text-gray-700 shadow-sm hover:shadow-md border border-gray-200'
                  }`}
                >
                  <span className="text-xl">{category.icon}</span>
                  <span className="font-medium">{category.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 pb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Popular Restaurants</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRestaurants.map((restaurant: Restaurant) => (
                <RestaurantCard 
                  key={restaurant.id} 
                  restaurant={restaurant} 
                  onClick={() => openRestaurant(restaurant.id)} 
                />
              ))}
            </div>
            
            {filteredRestaurants.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                <p className="text-lg">No restaurants found</p>
              </div>
            )}
          </div>
        </>
      )}

      {view === 'restaurant' && selectedRestaurant && (
        <div className="animate-fade-in">
          <div className="relative h-64 md:h-96">
            <img
              src={selectedRestaurant.image}
              alt={selectedRestaurant.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <button 
              onClick={goHome}
              className="absolute top-4 left-4 bg-white/90 p-2 rounded-full hover:bg-white"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl font-bold mb-2">{selectedRestaurant.name}</h1>
                <p className="text-lg opacity-90 mb-4">{selectedRestaurant.cuisine}</p>
                <div className="flex items-center gap-4 text-sm">
                  <span className="bg-white/20 px-3 py-1 rounded-full">
                    ⭐ {selectedRestaurant.rating}
                  </span>
                  <span className="bg-white/20 px-3 py-1 rounded-full">
                    {selectedRestaurant.delivery_time}
                  </span>
                  <span className="bg-white/20 px-3 py-1 rounded-full">
                    Min. ${selectedRestaurant.min_order}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Menu</h2>
                <div className="space-y-4">
                  {restaurantMenuItems.map((item: MenuItem) => (
                    <MenuItemCard 
                      key={item.id} 
                      item={item} 
                      restaurantName={selectedRestaurant.name}
                      restaurantId={selectedRestaurant.id}
                    />
                  ))}
                </div>
              </div>

              <div className="hidden lg:block lg:col-span-1">
                <div className="sticky top-24 bg-white rounded-2xl shadow-lg border p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Your Order</h3>
                  <CartSummary />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {view === 'orders' && (
        <div className="max-w-4xl mx-auto px-4 py-8">
          <button 
            onClick={goHome}
            className="mb-6 flex items-center gap-2 text-gray-600 hover:text-[#D70F64] transition-colors"
          >
            <span>←</span> Back to restaurants
          </button>
          <Orders />
        </div>
      )}

      {/* Mobile Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div 
            className="absolute inset-0 bg-black/50" 
            onClick={() => setIsCartOpen(false)}
          />
          <div className="relative w-full max-w-md bg-white h-full shadow-xl overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Your Order</h2>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <CartSummary onClose={() => setIsCartOpen(false)} />
            </div>
          </div>
        </div>
      )}

      <Toaster position="top-center" richColors />

      <footer className="bg-gray-900 text-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <img 
                src="https://plus.unsplash.com/premium_vector-1720649830313-3522876ae9cb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Zm9vZCUyMGRlbGl2ZXJ5fGVufDB8fDB8fHww" 
                alt="Food Delivery Logo" 
                className="w-8 h-8 object-contain mr-2"
              />
              <span className="text-xl font-bold">foodDelivery</span>
            </div>
            <p className="text-gray-400 text-sm">Delivering happiness to your door</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">About</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>About Us</li>
              <li>Careers</li>
              <li>Press</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Terms</li>
              <li>Privacy</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Help</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Contact</li>
              <li>FAQs</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}

export default App;