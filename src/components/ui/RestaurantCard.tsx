import { Star, Clock } from "lucide-react";
import { Restaurant } from "../../data/mockData";

interface RestaurantCardProps {
  restaurant: Restaurant;
  onClick?: () => void;
}

export function RestaurantCard({ restaurant, onClick }: RestaurantCardProps) {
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
          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
          <span className="font-bold text-sm">{restaurant.rating}</span>
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-bold text-xl text-gray-800 mb-1">{restaurant.name}</h3>
        <p className="text-gray-500 text-sm mb-3">{restaurant.cuisine}</p>
        
        <div className="flex items-center gap-4 text-sm text-gray-600 border-t border-gray-100 pt-3">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4 text-[#D70F64]" />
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