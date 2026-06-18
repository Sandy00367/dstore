'use client';

import { useState, useEffect, use } from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Loader } from '@/components/ui/Loader';
import { Package, MapPin, CreditCard, TruckIcon, Clock, CheckCircle, XCircle, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getOrderById, cancelOrder, getOrderStatusColor, type Order } from '@/lib/api/orders';
import { useStore } from '@/context/StoreContext';

export default function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { addToast } = useStore();
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isCancelling, setIsCancelling] = useState(false);

  useEffect(() => {
    loadOrder();
  }, [id]);

  async function loadOrder() {
    setIsLoading(true);
    try {
      const data = await getOrderById(id);
      setOrder(data);
    } catch (error) {
      console.error('Error loading order:', error);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleCancelOrder() {
    if (!order) return;
    
    if (!confirm('Are you sure you want to cancel this order?')) return;

    setIsCancelling(true);
    try {
      const success = await cancelOrder(order.id);
      if (success) {
        addToast('Order cancelled successfully', 'success');
        await loadOrder(); // Reload order data
      } else {
        addToast('Cannot cancel this order', 'error');
      }
    } catch (error) {
      console.error('Error cancelling order:', error);
      addToast('Failed to cancel order', 'error');
    } finally {
      setIsCancelling(false);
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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900 flex items-center justify-center">
        <Loader size="lg" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900 flex items-center justify-center">
        <div className="text-center">
          <Package className="w-16 h-16 mx-auto mb-4 text-neutral-300" />
          <h1 className="text-3xl font-bold mb-4">Order Not Found</h1>
          <p className="text-neutral-600 dark:text-neutral-400 mb-6">
            The order you're looking for doesn't exist
          </p>
          <Link href="/orders">
            <Button size="lg">Back to Orders</Button>
          </Link>
        </div>
      </div>
    );
  }

  const StatusIcon = getStatusIcon(order.status);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900">
      <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12">
        {/* Back Button */}
        <Link href="/orders" className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6">
          <ChevronLeft className="w-5 h-5 mr-1" />
          Back to Orders
        </Link>

        {/* Order Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-2">
                Order {order.id}
              </h1>
              <p className="text-neutral-600 dark:text-neutral-400">
                Placed on {new Date(order.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getOrderStatusColor(order.status)}`}>
                <StatusIcon className="w-4 h-4 inline mr-2" />
                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
              </span>
            </div>
          </div>

          {/* Order Timeline */}
          <Card className="shadow-xl mb-6">
            <CardContent className="p-6">
              <div className="flex justify-between items-center">
                {['pending', 'processing', 'shipped', 'delivered'].map((status, index) => {
                  const Icon = getStatusIcon(status as Order['status']);
                  const isActive = order.status === status;
                  const isPast = ['pending', 'processing', 'shipped', 'delivered'].indexOf(order.status) > index;
                  const isCancelled = order.status === 'cancelled';

                  return (
                    <div key={status} className="flex items-center flex-1">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center ${
                            isCancelled
                              ? 'bg-neutral-200 dark:bg-neutral-700 text-neutral-400'
                              : isActive || isPast
                              ? 'bg-primary-600 text-white'
                              : 'bg-neutral-200 dark:bg-neutral-700 text-neutral-400'
                          }`}
                        >
                          <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                        </div>
                        <span className="text-xs sm:text-sm font-medium mt-2 capitalize hidden sm:block">
                          {status}
                        </span>
                      </div>
                      {index < 3 && (
                        <div
                          className={`h-1 flex-1 mx-2 ${
                            isCancelled
                              ? 'bg-neutral-200 dark:bg-neutral-700'
                              : isPast
                              ? 'bg-primary-600'
                              : 'bg-neutral-200 dark:bg-neutral-700'
                          }`}
                        ></div>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Tracking Info */}
          {order.trackingNumber && (
            <Card className="shadow-xl mb-6">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <TruckIcon className="w-8 h-8 text-primary-600" />
                  <div>
                    <h3 className="font-bold mb-1">Tracking Number</h3>
                    <p className="text-lg font-mono">{order.trackingNumber}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Items */}
            <Card className="shadow-xl">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4">Order Items</h2>
                <div className="space-y-4">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 border border-neutral-200 dark:border-neutral-700 rounded-lg">
                      <div className="w-16 h-16 bg-neutral-200 dark:bg-neutral-700 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-bold text-neutral-400">
                          {item.productName.substring(0, 2)}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium mb-1">{item.productName}</h3>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">
                          Quantity: {item.quantity}
                        </p>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">
                          ${item.price.toFixed(2)} each
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Shipping Address */}
            <Card className="shadow-xl">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4 flex items-center">
                  <MapPin className="w-5 h-5 mr-2" />
                  Shipping Address
                </h2>
                <div className="text-neutral-700 dark:text-neutral-300">
                  <p className="font-semibold mb-2">{order.shippingAddress.fullName}</p>
                  <p>{order.shippingAddress.addressLine1}</p>
                  {order.shippingAddress.addressLine2 && <p>{order.shippingAddress.addressLine2}</p>}
                  <p>
                    {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
                  </p>
                  <p>{order.shippingAddress.country}</p>
                  <p className="mt-2">{order.shippingAddress.phone}</p>
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card className="shadow-xl">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4 flex items-center">
                  <CreditCard className="w-5 h-5 mr-2" />
                  Payment Method
                </h2>
                <p className="text-neutral-700 dark:text-neutral-300">{order.paymentMethod}</p>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Order Summary */}
            <Card className="shadow-xl mb-6 sticky top-4">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Order Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-neutral-600 dark:text-neutral-400">Subtotal</span>
                    <span className="font-medium">${order.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600 dark:text-neutral-400">Tax</span>
                    <span className="font-medium">${order.tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600 dark:text-neutral-400">Shipping</span>
                    <span className="font-medium">
                      {order.shipping === 0 ? 'FREE' : `$${order.shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="border-t border-neutral-200 dark:border-neutral-700 pt-3">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-primary-600">${order.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card className="shadow-xl">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Actions</h3>
                <div className="space-y-3">
                  {order.status === 'pending' && (
                    <Button
                      fullWidth
                      variant="outline"
                      onClick={handleCancelOrder}
                      disabled={isCancelling}
                    >
                      {isCancelling ? 'Cancelling...' : 'Cancel Order'}
                    </Button>
                  )}
                  {order.status === 'delivered' && (
                    <>
                      <Button fullWidth>Leave a Review</Button>
                      <Button fullWidth variant="outline">Buy Again</Button>
                    </>
                  )}
                  {order.trackingNumber && (
                    <Link href={`/track?number=${order.trackingNumber}`}>
                      <Button fullWidth variant="outline">
                        <TruckIcon className="w-4 h-4 mr-2" />
                        Track Package
                      </Button>
                    </Link>
                  )}
                  <Button fullWidth variant="outline">Download Invoice</Button>
                  <Button fullWidth variant="outline">Contact Support</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
