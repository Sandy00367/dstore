'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Loader } from '@/components/ui/Loader';
import { 
  Search, 
  Package, 
  MapPin, 
  Truck, 
  CheckCircle, 
  Clock, 
  Calendar,
  Navigation,
  Box,
  AlertCircle
} from 'lucide-react';
import Link from 'next/link';
import { getTrackingInfo, formatTrackingStatus, getStatusColor, getStatusProgress, type DeliveryInfo } from '@/lib/api/tracking';
import { useStore } from '@/context/StoreContext';

export default function TrackPage() {
  const { addToast } = useStore();
  const [trackingNumber, setTrackingNumber] = useState('');
  const [trackingInfo, setTrackingInfo] = useState<DeliveryInfo | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleTrackPackage = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!trackingNumber.trim()) {
      addToast('Please enter a tracking number', 'error');
      return;
    }

    setIsLoading(true);
    setHasSearched(true);

    try {
      const info = await getTrackingInfo(trackingNumber.trim());
      setTrackingInfo(info);
      
      if (!info) {
        addToast('Tracking number not found', 'error');
      }
    } catch (error) {
      addToast('Failed to fetch tracking info', 'error');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    const lowerStatus = status.toLowerCase();
    if (lowerStatus.includes('delivered')) return <CheckCircle className="w-5 h-5" />;
    if (lowerStatus.includes('out for delivery')) return <Truck className="w-5 h-5" />;
    if (lowerStatus.includes('transit')) return <Navigation className="w-5 h-5" />;
    if (lowerStatus.includes('picked')) return <Box className="w-5 h-5" />;
    return <Package className="w-5 h-5" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900">
      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* Page Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary-500 to-purple-600 rounded-full mb-4">
            <Package className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-neutral-900 dark:text-white mb-3">Track Your Order</h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Enter your tracking number to see real-time delivery updates
          </p>
        </div>

        {/* Search Form */}
        <Card className="mb-10 border-3 border-neutral-200 dark:border-neutral-700 shadow-2xl">
          <CardContent className="p-8">
            <form onSubmit={handleTrackPackage} className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="text"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  placeholder="Enter tracking number (e.g., TRK123456789)"
                  className="w-full px-6 py-4 text-lg border-2 border-neutral-300 dark:border-neutral-600 rounded-lg focus:border-primary-500 focus:outline-none dark:bg-neutral-900 dark:text-white"
                />
              </div>
              <Button 
                type="submit" 
                size="lg" 
                disabled={isLoading}
                className="px-8 py-4 text-lg"
              >
                {isLoading ? (
                  <>
                    <Loader className="w-5 h-5 mr-2" />
                    Tracking...
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5 mr-2" />
                    Track Package
                  </>
                )}
              </Button>
            </form>

            {/* Quick Access */}
            <div className="mt-6 pt-6 border-t border-neutral-200 dark:border-neutral-700">
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-3">Quick Access:</p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setTrackingNumber('TRK123456789')}
                  className="px-4 py-2 text-sm bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 rounded-lg transition-colors"
                >
                  TRK123456789
                </button>
                <button
                  type="button"
                  onClick={() => setTrackingNumber('TRK987654321')}
                  className="px-4 py-2 text-sm bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 rounded-lg transition-colors"
                >
                  TRK987654321
                </button>
                <Link 
                  href="/orders"
                  className="px-4 py-2 text-sm text-primary-600 hover:text-primary-700 font-semibold"
                >
                  View My Orders →
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center py-12">
            <Loader size="lg" />
          </div>
        )}

        {/* Tracking Results */}
        {!isLoading && trackingInfo && (
          <div className="space-y-8">
            {/* Status Overview */}
            <Card className="border-3 border-neutral-200 dark:border-neutral-700 shadow-2xl overflow-hidden">
              <div className="bg-gradient-to-r from-primary-500 to-purple-600 p-8 text-white">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-sm opacity-90 mb-1">Tracking Number</p>
                    <p className="text-2xl font-bold">{trackingInfo.trackingNumber}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm opacity-90 mb-1">Order ID</p>
                    <Link 
                      href={`/orders/${trackingInfo.orderId}`}
                      className="text-xl font-semibold hover:underline"
                    >
                      {trackingInfo.orderId}
                    </Link>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="opacity-90">Delivery Progress</span>
                    <span className="font-bold">{getStatusProgress(trackingInfo.currentStatus)}%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
                    <div 
                      className="bg-white h-full rounded-full transition-all duration-500"
                      style={{ width: `${getStatusProgress(trackingInfo.currentStatus)}%` }}
                    />
                  </div>
                  <p className="text-lg font-semibold mt-3">
                    {formatTrackingStatus(trackingInfo.currentStatus)}
                  </p>
                </div>
              </div>

              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Truck className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-1">Carrier</p>
                      <p className="font-bold text-lg">{trackingInfo.carrier}</p>
                      <p className="text-sm text-neutral-500">{trackingInfo.service}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-1">Est. Delivery</p>
                      <p className="font-bold text-lg">
                        {new Date(trackingInfo.estimatedDelivery).toLocaleDateString('en-US', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </p>
                      {trackingInfo.currentStatus !== 'delivered' && (
                        <p className="text-sm text-neutral-500">By end of day</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-1">Route</p>
                      <p className="font-semibold text-sm">{trackingInfo.origin}</p>
                      <p className="text-neutral-500 text-sm">→</p>
                      <p className="font-semibold text-sm">{trackingInfo.destination}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tracking Timeline */}
            <Card className="border-3 border-neutral-200 dark:border-neutral-700 shadow-2xl">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                  <Clock className="w-6 h-6 text-primary-600" />
                  Tracking History
                </h2>

                <div className="relative">
                  {/* Timeline Line */}
                  <div className="absolute left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-primary-500 to-neutral-200 dark:to-neutral-700" />

                  {/* Events */}
                  <div className="space-y-6">
                    {trackingInfo.events.map((event, index) => (
                      <div key={event.id} className="relative flex items-start gap-6">
                        {/* Icon */}
                        <div className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                          event.isCompleted 
                            ? 'bg-gradient-to-br from-primary-500 to-purple-600 text-white shadow-lg' 
                            : 'bg-neutral-200 dark:bg-neutral-700 text-neutral-400'
                        }`}>
                          {getStatusIcon(event.status)}
                        </div>

                        {/* Content */}
                        <div className={`flex-1 pb-8 ${!event.isCompleted && 'opacity-50'}`}>
                          <div className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-md border-2 border-neutral-100 dark:border-neutral-700">
                            <div className="flex items-start justify-between mb-2">
                              <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                                {event.status}
                              </h3>
                              {event.isCompleted && (
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(trackingInfo.currentStatus)}`}>
                                  Completed
                                </span>
                              )}
                            </div>
                            
                            <p className="text-neutral-700 dark:text-neutral-300 mb-3">
                              {event.description}
                            </p>
                            
                            <div className="flex items-center gap-4 text-sm text-neutral-500">
                              <div className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                <span>{event.location}</span>
                              </div>
                              {event.timestamp && (
                                <div className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  <span>
                                    {new Date(event.timestamp).toLocaleString('en-US', {
                                      month: 'short',
                                      day: 'numeric',
                                      hour: 'numeric',
                                      minute: '2-digit',
                                      hour12: true
                                    })}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href={`/orders/${trackingInfo.orderId}`}>
                <Button size="lg" variant="outline">
                  <Package className="w-5 h-5 mr-2" />
                  View Order Details
                </Button>
              </Link>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => {
                  setTrackingNumber('');
                  setTrackingInfo(null);
                  setHasSearched(false);
                }}
              >
                Track Another Package
              </Button>
            </div>
          </div>
        )}

        {/* No Results */}
        {!isLoading && hasSearched && !trackingInfo && (
          <Card className="border-3 border-neutral-200 dark:border-neutral-700">
            <CardContent className="p-12">
              <div className="flex flex-col items-center justify-center py-12 px-4">
                <div className="mb-4 text-neutral-400 dark:text-neutral-600">
                  <AlertCircle className="w-16 h-16" />
                </div>
                
                <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-2">
                  Tracking Number Not Found
                </h3>
                
                <p className="text-neutral-600 dark:text-neutral-400 text-center mb-6 max-w-md">
                  We couldn't find any shipment with this tracking number. Please check the number and try again.
                </p>
                
                <div className="flex gap-3">
                  <Button onClick={() => {
                    setTrackingNumber('');
                    setHasSearched(false);
                  }}>
                    Try Again
                  </Button>
                  <Link href="/orders">
                    <Button variant="outline">
                      View My Orders
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Help Section */}
        {!hasSearched && (
          <Card className="mt-12 border-2 border-neutral-200 dark:border-neutral-700">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold mb-4">Need Help?</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Where can I find my tracking number?</h4>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    Your tracking number can be found in your order confirmation email or on your order details page.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">How often is tracking updated?</h4>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    Tracking information is updated in real-time as your package moves through our network.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
