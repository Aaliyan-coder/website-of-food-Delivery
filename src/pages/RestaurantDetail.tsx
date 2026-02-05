import { useParams, useNavigate } from "react-router-dom";
import { restaurants, menuItems } from "../data/mockData";
import { useCartStore } from "../store/cartStore";
import { ArrowLeft, ShoppingBag } from "lucide-react";

export default function RestaurantDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const restaurant = restaurants.find((r) => r.id === Number(id));
  const items = menuItems.filter((item) => item.restaurant_id === Number(id));
  const { addItem, getTotalItems, getTotalPrice } = useCartStore();

  if (!restaurant) {
    return <div>Restaurant not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-700 hover:text-pink-600"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back</span>
          </button>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <ShoppingBag className="w-6 h-6" />
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-pink-600 text-white text-xs rounded-full flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </div>
            <span className="font-semibold">Rs. {getTotalPrice()}</span>
          </div>
        </div>
      </header>

      {/* Restaurant Info */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{restaurant.name}</h1>
          <p className="text-gray-600">{restaurant.cuisine}</p>
          <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
            <span>⭐ {restaurant.rating}</span>
            <span>{restaurant.delivery_time}</span>
            <span>Rs. {restaurant.delivery_fee} delivery</span>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="container mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6">Menu</h2>
        <div className="grid grid-cols-1 gap-4">
          {items.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-lg shadow-sm flex gap-4">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-24 h-24 object-cover rounded-lg"
              />
              <div className="flex-1">
                <h3 className="font-bold text-lg">{item.name}</h3>
                <p className="text-gray-600 text-sm mb-2">{item.description}</p>
                <p className="font-semibold text-pink-600">Rs. {item.price}</p>
              </div>
              <button
                onClick={() => addItem({
                  id: item.id,
                  name: item.name,
                  price: item.price,
                  quantity: 1,
                  image: item.image,
                  restaurant_id: restaurant.id
                })}
                className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 h-fit self-center"
              >
                Add
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}