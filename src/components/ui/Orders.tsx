import { useEffect, useState } from 'react';
import { fetchWithAuth } from '@/store/authStore';
import { toast } from 'sonner';
import { Loader2, Package, Clock, CheckCircle } from 'lucide-react';

interface OrderItem {
  id: number;
  menu_item_id: number;
  quantity: number;
  price_at_time: number;
  item_name: string;
}

interface Order {
  id: number;
  total_amount: number;
  status: string;
  created_at: string;
  items: OrderItem[];
}

export function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const data = await fetchWithAuth('/orders');
      setOrders(data);
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="text-green-500" size={20} />;
      case 'pending':
        return <Clock className="text-yellow-500" size={20} />;
      default:
        return <Package className="text-blue-500" size={20} />;
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="animate-spin text-[#D70F64]" size={32} />
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <Package className="w-12 h-12 mx-auto mb-4 opacity-30" />
        <p className="text-lg">No orders yet</p>
        <p className="text-sm">Your order history will appear here</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Orders</h2>
      {orders.map((order) => (
        <div key={order.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-bold text-lg">Order #{order.id}</span>
                {getStatusIcon(order.status)}
                <span className="text-sm capitalize text-gray-600">{order.status}</span>
              </div>
              <p className="text-sm text-gray-500">
                {new Date(order.created_at).toLocaleDateString()} at{' '}
                {new Date(order.created_at).toLocaleTimeString()}
              </p>
            </div>
            <span className="font-bold text-[#D70F64] text-lg">
              ${order.total_amount.toFixed(2)}
            </span>
          </div>

          <div className="border-t border-gray-100 pt-4 space-y-2">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex justify-between text-sm">
                <span className="text-gray-600">
                  {item.quantity}x {item.item_name}
                </span>
                <span className="text-gray-800">
                  ${(item.price_at_time * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}