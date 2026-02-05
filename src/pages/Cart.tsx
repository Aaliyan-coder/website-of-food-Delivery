import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Plus, Minus, Trash2, MapPin, CreditCard, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useCartStore, useAuthStore, useOrderStore } from '@/store';
import type { Address } from '@/types';

export default function Cart() {
  const navigate = useNavigate();
  const { items, removeItem, updateQuantity, getSubtotal, getDeliveryFee, getTotal, clearCart, restaurantId, restaurantName } = useCartStore();
  const { user } = useAuthStore();
  const { createOrder } = useOrderStore();
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(user?.addresses.find(a => a.isDefault) || null);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Header */}
        <div className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center h-16">
              <button
                onClick={() => navigate(-1)}
                className="flex items-center text-gray-700 hover:text-foodpanda-pink transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
                <span className="ml-1 font-medium">Back</span>
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <div className="text-center px-4">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Trash2 className="w-12 h-12 text-gray-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Add some delicious items from our restaurants</p>
            <Button
              onClick={() => navigate('/')}
              className="bg-foodpanda-pink hover:bg-foodpanda-pink-dark"
            >
              Browse Restaurants
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const handlePlaceOrder = async () => {
    if (!selectedAddress) return;
    
    setIsPlacingOrder(true);
    
    // Find restaurant from items
    const restaurant = items[0]?.restaurantName;
    if (!restaurant) return;

    // Create order
    const order = createOrder(
      items,
      { id: restaurantId!, name: restaurant, image: '', cuisine: [], rating: 0, reviewCount: 0, deliveryTime: '', deliveryFee: getDeliveryFee(), minOrder: 0, isOpen: true, menu: [], address: '', distance: '' },
      selectedAddress,
      getSubtotal(),
      getDeliveryFee()
    );

    clearCart();
    navigate(`/order/${order.id}`);
  };

  const groupedItems = items.reduce((acc, item) => {
    if (!acc[item.restaurantId]) {
      acc[item.restaurantId] = [];
    }
    acc[item.restaurantId].push(item);
    return acc;
  }, {} as Record<string, typeof items>);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center text-gray-700 hover:text-foodpanda-pink transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
              <span className="ml-1 font-medium">Back</span>
            </button>
            <h1 className="ml-4 text-xl font-bold">Your Cart</h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {Object.entries(groupedItems).map(([restId, restaurantItems]) => (
              <div key={restId} className="bg-white rounded-2xl shadow-card overflow-hidden">
                <div className="p-4 bg-gray-50 border-b">
                  <h2 className="font-semibold text-gray-900">{restaurantItems[0].restaurantName}</h2>
                </div>
                <div className="p-4 space-y-4">
                  {restaurantItems.map((item) => (
                    <div key={item.menuItem.id} className="flex gap-4">
                      <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={item.menuItem.image}
                          alt={item.menuItem.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900">{item.menuItem.name}</h3>
                        <p className="text-sm text-gray-500">${item.menuItem.price.toFixed(2)}</p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className="font-semibold">
                          ${(item.menuItem.price * item.quantity).toFixed(2)}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.menuItem.id, item.quantity - 1)}
                            className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:border-foodpanda-pink hover:text-foodpanda-pink transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center font-semibold">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.menuItem.id, item.quantity + 1)}
                            className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:border-foodpanda-pink hover:text-foodpanda-pink transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.menuItem.id)}
                          className="text-red-500 hover:text-red-600 text-sm flex items-center gap-1"
                        >
                          <Trash2 className="w-4 h-4" />
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Delivery Address */}
            <div className="bg-white rounded-2xl shadow-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-foodpanda-pink" />
                <h2 className="text-lg font-semibold">Delivery Address</h2>
              </div>

              {user?.addresses && user.addresses.length > 0 ? (
                <RadioGroup
                  value={selectedAddress?.id}
                  onValueChange={(value) => {
                    const addr = user.addresses.find(a => a.id === value);
                    setSelectedAddress(addr || null);
                  }}
                  className="space-y-3"
                >
                  {user.addresses.map((address) => (
                    <div
                      key={address.id}
                      className={`flex items-start gap-3 p-4 rounded-xl border-2 transition-colors ${
                        selectedAddress?.id === address.id
                          ? 'border-foodpanda-pink bg-foodpanda-pink/5'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <RadioGroupItem value={address.id} id={address.id} className="mt-1" />
                      <div className="flex-1">
                        <Label htmlFor={address.id} className="font-semibold cursor-pointer">
                          {address.label}
                          {address.isDefault && (
                            <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                              Default
                            </span>
                          )}
                        </Label>
                        <p className="text-sm text-gray-600 mt-1">
                          {address.street}, {address.city}, {address.zipCode}
                        </p>
                      </div>
                    </div>
                  ))}
                </RadioGroup>
              ) : (
                <div className="text-center py-6">
                  <p className="text-gray-600 mb-4">No addresses saved</p>
                  <Button
                    variant="outline"
                    onClick={() => navigate('/profile')}
                    className="border-foodpanda-pink text-foodpanda-pink hover:bg-foodpanda-pink/5"
                  >
                    Add Address
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-card p-6 sticky top-24">
              <h2 className="text-lg font-semibold mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${getSubtotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span>{getDeliveryFee() === 0 ? 'FREE' : `$${getDeliveryFee().toFixed(2)}`}</span>
                </div>
                {getDeliveryFee() === 0 && (
                  <div className="text-sm text-green-600">
                    You saved $2.99 on delivery!
                  </div>
                )}
                <div className="border-t pt-3">
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span className="text-foodpanda-pink">${getTotal().toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <Button
                className="w-full h-14 bg-foodpanda-pink hover:bg-foodpanda-pink-dark text-white font-semibold text-lg"
                disabled={!selectedAddress || isPlacingOrder}
                onClick={handlePlaceOrder}
              >
                {isPlacingOrder ? 'Placing Order...' : 'Place Order'}
              </Button>

              {!selectedAddress && (
                <p className="text-sm text-red-500 text-center mt-3">
                  Please select a delivery address
                </p>
              )}

              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Truck className="w-5 h-5" />
                  <span>Delivery in 25-45 minutes</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <CreditCard className="w-5 h-5" />
                  <span>Secure payment</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
