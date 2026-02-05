import { Plus } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import type { MenuItem } from "@/hooks/useRestaurants";
// Or if MenuItem is defined locally, remove the import entirely

interface MenuItemProps {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  onAdd: () => void;
}

export function MenuItem({ name, description, price, image, onAdd }: MenuItemProps) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm flex gap-4 hover:shadow-md transition-shadow">
      <img 
        src={image} 
        alt={name} 
        className="w-24 h-24 object-cover rounded-lg"
      />
      <div className="flex-1">
        <h3 className="font-bold text-lg text-gray-800">{name}</h3>
        <p className="text-gray-600 text-sm mb-2">{description}</p>
        <p className="font-semibold text-pink-600">Rs. {price}</p>
      </div>
      <button
        onClick={onAdd}
        className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 h-fit self-center transition-colors"
      >
        Add
      </button>
    </div>
  );
}