import { useCartStore } from '@/store/cartStore';
import { Plus } from 'lucide-react';

interface MenuItemCardProps {
  item: {
    id: number;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
  };
  restaurantName: string;
  restaurantId: number;
}

export function MenuItemCard({ item, restaurantName, restaurantId }: MenuItemCardProps) {
  const { addItem } = useCartStore();

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4 hover:shadow-md transition-shadow">
      <img 
        src={item.image} 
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
            <Plus className="w-4 h-4" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}