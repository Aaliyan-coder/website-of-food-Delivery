import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartDrawer = ({ isOpen, onClose }: CartDrawerProps) => {
  const { items, removeItem, addItem, total, itemCount } = useCartStore();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute inset-y-0 right-0 max-w-md w-full bg-white shadow-2xl transform transition-transform animate-slide-in">
        <div className="h-full flex flex-col">
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-800">Your Cart ({itemCount})</h2>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={24} className="text-gray-500" />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 ? (
              <div className="text-center text-gray-400 mt-12">
                <ShoppingBag size={64} className="mx-auto mb-4 opacity-30" />
                <p className="text-lg">Your cart is empty</p>
                <button 
                  onClick={onClose}
                  className="mt-4 text-[#D70F64] font-medium hover:underline"
                >
                  Browse restaurants
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4 bg-gray-50 p-4 rounded-xl">
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-800">{item.name}</h4>
                      <p className="text-sm text-gray-500">{item.restaurantName}</p>
                      <p className="text-[#D70F64] font-medium mt-1">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                    <div className="flex items-center space-x-3 bg-white rounded-lg shadow-sm p-1">
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="p-2 hover:bg-gray-100 rounded-md text-gray-600"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="font-bold w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => addItem(item)}
                        className="p-2 hover:bg-gray-100 rounded-md text-[#D70F64]"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {items.length > 0 && (
            <div className="border-t border-gray-200 p-6 bg-gray-50">
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-600">Subtotal</span>
                <span className="text-2xl font-bold text-gray-800">${total.toFixed(2)}</span>
              </div>
              <button className="w-full bg-[#D70F64] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#b50d53] transition-colors shadow-lg shadow-pink-200">
                Go to Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};