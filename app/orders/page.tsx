'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Loader } from '@/components/ui/Loader';
import { Package, Clock, TruckIcon, CheckCircle, XCircle, Eye, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { getAllOrders, getOrderStatusColor, type Order } from '@/lib/api/orders';

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | Order['status']>('all');

  useEffect(() => {
    loadOrders();
  }, []);

  async function loadOrders() {
    setIsLoading(true);
    try {
      const data = await getAllOrders(1); // Mock user ID
      setOrders(data);
    } catch (error) {
      console.error('Error loading orders:', error);
    } finally {
      setIsLoading(false);
    }
  }

  const getStatusIcon = (status: Order['status']) => {
    const icons = {
      pending: Clock,
      processing: Package,
      shipped: TruckIcon,
      delivered: CheckCircle,
      cancelled: XCircle,
    };
    return icons[status];
  };

  const filteredOrders = filter === 'all' 
    ? orders 
    : orders.filter(order => order.status === filter);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900 flex items-center justify-center">
        <Loader size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
        <div className="mb-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl flex items-center justify-center shadow-lg">
                <Package className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl sm:text-5xl font-bold text-neutral-900 dark:text-white">
                  My Orders
                </h1>
                <p className="text-lg text-neutral-600 dark:text-neutral-400 mt-1">
                  Track and manage your orders
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Link href="/track">
                <Button size="lg" variant="outline">
                  <TruckIcon className="w-5 h-5 mr-2" />
                  Track Package
                </Button>
              </Link>
              <Link href="/delivery-history">
                <Button size="lg" variant="outline">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Delivery History
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mb-8 flex flex-wrap gap-3 bg-white dark:bg-neutral-800 p-4 rounded-2xl shadow-xl border-2 border-neutral-100 dark:border-neutral-700">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 shadow-md hover:shadow-lg ${
              filter === 'all'
                ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white scale-105'
                : 'bg-neutral-100 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-600'
            }`}
          >
            All Orders <span className="ml-2 px-2 py-1 bg-white dark:bg-neutral-800 rounded-full text-xs">{orders.length}</span>
          </button>
          <button
            onClick={() => setFilter('pending')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'pending'
                ? 'bg-primary-600 text-white'
                : 'bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-700'
            }`}
          >
            Pending ({orders.filter(o => o.status === 'pending').length})
          </button>
          <button
            onClick={() => setFilter('processing')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'processing'
                ? 'bg-primary-600 text-white'
                : 'bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-700'
            }`}
          >
            Processing ({orders.filter(o => o.status === 'processing').length})
          </button>
          <button
            onClick={() => setFilter('shipped')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'shipped'
                ? 'bg-primary-600 text-white'
                : 'bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-700'
            }`}
          >
            Shipped ({orders.filter(o => o.status === 'shipped').length})
          </button>
          <button
            onClick={() => setFilter('delivered')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'delivered'
                ? 'bg-primary-600 text-white'
                : 'bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-700'
            }`}
          >
            Delivered ({orders.filter(o => o.status === 'delivered').length})
          </button>
        </div>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <Card className="shadow-2xl border-2 border-neutral-100 dark:border-neutral-700">
            <CardContent className="p-12 text-center">
              <Package className="w-16 h-16 mx-auto mb-4 text-neutral-300" />
              <h3 className="text-xl font-bold mb-2">No orders found</h3>
              <p className="text-neutral-600 dark:text-neutral-400 mb-6">
                {filter === 'all' 
                  ? "You haven't placed any orders yet" 
                  : `No ${filter} orders found`}
              </p>
              <Link href="/products">
                <Button size="lg">Start Shopping</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => {
              const StatusIcon = getStatusIcon(order.status);
              
              return (
                <Card key={order.id} className="shadow-2xl hover:shadow-3xl transition-all duration-300 border-2 border-neutral-100 dark:border-neutral-700 hover:border-primary-300">
                  <CardContent className="p-8">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold">{order.id}</h3>
                          <span className={`px-4 py-2 rounded-full text-sm font-bold shadow-md ${getOrderStatusColor(order.status)}`}>
                            <StatusIcon className="w-4 h-4 inline mr-2" />
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </span>
                        </div>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">
                          Placed on {new Date(order.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </p>
                      </div>
                      <div className="text-left sm:text-right">
                        <p className="text-2xl font-bold text-primary-600">
                          ${order.total.toFixed(2)}
                        </p>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">
                          {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                        </p>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div className="space-y-4 mb-6">
                      {order.items.map((item, index) => (
                        <div key={index} className="flex items-center gap-4 p-4 bg-neutral-50 dark:bg-neutral-800 rounded-xl border-2 border-neutral-200 dark:border-neutral-700">
                          <div className="w-16 h-16 bg-gradient-to-br from-neutral-200 to-neutral-300 dark:from-neutral-700 dark:to-neutral-800 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                            <span className="text-xs font-bold text-neutral-400">
                              {item.productName.substring(0, 2)}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium truncate">{item.productName}</p>
                            <p className="text-sm text-neutral-600 dark:text-neutral-400">
                              Qty: {item.quantity} × ${item.price.toFixed(2)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Tracking Info */}
                    {order.trackingNumber && (
                      <div className="mb-6 p-5 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl border-2 border-blue-200 dark:border-blue-800 shadow-md">
                        <p className="font-bold text-blue-900 dark:text-blue-300 flex items-center gap-2">
                          <TruckIcon className="w-5 h-5" />
                          Tracking: <span className="font-mono">{order.trackingNumber}</span>
                        </p>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex flex-wrap gap-3">
                      <Link href={`/orders/${order.id}`}>
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </Button>
                      </Link>
                      {order.status === 'delivered' && (
                        <Button size="sm" variant="outline">
                          Buy Again
                        </Button>
                      )}
                      {order.trackingNumber && (
                        <Button size="sm" variant="outline">
                          Track Order
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {/* Continue Shopping */}
        {filteredOrders.length > 0 && (
          <div className="mt-8 text-center">
            <Link href="/products">
              <Button size="lg" variant="outline">
                Continue Shopping
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
