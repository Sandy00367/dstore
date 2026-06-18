'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Loader } from '@/components/ui/Loader';
import { 
  Package, 
  CheckCircle, 
  Calendar,
  Star,
  Truck,
  ExternalLink,
  Filter
} from 'lucide-react';
import Link from 'next/link';
import { getDeliveryHistory, type DeliveryHistory } from '@/lib/api/tracking';

export default function DeliveryHistoryPage() {
  const [deliveries, setDeliveries] = useState<DeliveryHistory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filterRating, setFilterRating] = useState<number | null>(null);

  useEffect(() => {
    loadDeliveryHistory();
  }, []);

  const loadDeliveryHistory = async () => {
    setIsLoading(true);
    try {
      const history = await getDeliveryHistory();
      setDeliveries(history);
    } catch (error) {
      console.error('Failed to load delivery history:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredDeliveries = filterRating
    ? deliveries.filter(d => d.rating === filterRating)
    : deliveries;

  const renderStars = (rating?: number) => {
    if (!rating) return null;
    return (
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < rating 
                ? 'fill-yellow-400 text-yellow-400' 
                : 'text-neutral-300 dark:text-neutral-600'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Page Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-500 to-blue-600 rounded-full mb-4">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-neutral-900 dark:text-white mb-3">Delivery History</h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            View all your past deliveries and their details
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <Card className="border-2 border-neutral-200 dark:border-neutral-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-1">Total Deliveries</p>
                  <p className="text-3xl font-bold text-neutral-900 dark:text-white">{deliveries.length}</p>
                </div>
                <div className="w-14 h-14 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-7 h-7 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-neutral-200 dark:border-neutral-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-1">This Month</p>
                  <p className="text-3xl font-bold text-neutral-900 dark:text-white">1</p>
                </div>
                <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                  <Calendar className="w-7 h-7 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-neutral-200 dark:border-neutral-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-1">Avg Rating</p>
                  <p className="text-3xl font-bold text-neutral-900 dark:text-white">
                    {(deliveries.reduce((sum, d) => sum + (d.rating || 0), 0) / deliveries.length).toFixed(1)}
                  </p>
                </div>
                <div className="w-14 h-14 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center">
                  <Star className="w-7 h-7 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-8 border-2 border-neutral-200 dark:border-neutral-700">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
                <span className="font-semibold">Filter by Rating:</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setFilterRating(null)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                    filterRating === null
                      ? 'bg-primary-600 text-white'
                      : 'bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700'
                  }`}
                >
                  All
                </button>
                {[5, 4, 3, 2, 1].map(rating => (
                  <button
                    key={rating}
                    onClick={() => setFilterRating(rating)}
                    className={`px-4 py-2 rounded-lg font-semibold transition-colors flex items-center gap-1 ${
                      filterRating === rating
                        ? 'bg-primary-600 text-white'
                        : 'bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700'
                    }`}
                  >
                    {rating} <Star className="w-4 h-4" />
                  </button>
                ))}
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

        {/* Delivery List */}
        {!isLoading && filteredDeliveries.length > 0 && (
          <div className="space-y-6">
            {filteredDeliveries.map((delivery) => (
              <Card key={delivery.orderId} className="border-2 border-neutral-200 dark:border-neutral-700 hover:border-primary-500 transition-colors">
                <CardContent className="p-8">
                  <div className="flex items-start justify-between gap-6">
                    {/* Product Info */}
                    <div className="flex items-start gap-6 flex-1">
                      <div className="w-24 h-24 bg-gradient-to-br from-primary-100 to-purple-100 dark:from-primary-900/20 dark:to-purple-900/20 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Package className="w-10 h-10 text-primary-600" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
                              {delivery.productName}
                            </h3>
                            <div className="flex items-center gap-4 text-sm text-neutral-600 dark:text-neutral-400">
                              <span className="flex items-center gap-1">
                                <CheckCircle className="w-4 h-4 text-green-600" />
                                Delivered
                              </span>
                              <span className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                {new Date(delivery.deliveredDate).toLocaleDateString('en-US', {
                                  month: 'long',
                                  day: 'numeric',
                                  year: 'numeric'
                                })}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Details Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                          <div className="bg-neutral-50 dark:bg-neutral-800 rounded-lg p-4">
                            <p className="text-xs text-neutral-600 dark:text-neutral-400 mb-1">Order ID</p>
                            <p className="font-semibold">{delivery.orderId}</p>
                          </div>
                          <div className="bg-neutral-50 dark:bg-neutral-800 rounded-lg p-4">
                            <p className="text-xs text-neutral-600 dark:text-neutral-400 mb-1">Tracking Number</p>
                            <p className="font-semibold">{delivery.trackingNumber}</p>
                          </div>
                          <div className="bg-neutral-50 dark:bg-neutral-800 rounded-lg p-4">
                            <p className="text-xs text-neutral-600 dark:text-neutral-400 mb-1">Your Rating</p>
                            <div className="flex items-center gap-2">
                              {renderStars(delivery.rating)}
                              <span className="font-semibold">{delivery.rating}/5</span>
                            </div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-wrap gap-3">
                          <Link href={`/orders/${delivery.orderId}`}>
                            <Button size="sm" variant="outline">
                              <Package className="w-4 h-4 mr-2" />
                              View Order
                            </Button>
                          </Link>
                          <Link href={`/track?number=${delivery.trackingNumber}`}>
                            <Button size="sm" variant="outline">
                              <Truck className="w-4 h-4 mr-2" />
                              View Tracking
                            </Button>
                          </Link>
                          <Button size="sm" variant="outline">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Buy Again
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && filteredDeliveries.length === 0 && (
          <Card className="border-2 border-neutral-200 dark:border-neutral-700">
            <CardContent className="p-12">
              <div className="flex flex-col items-center justify-center py-12 px-4">
                <div className="mb-4 text-neutral-400 dark:text-neutral-600">
                  <Package className="w-16 h-16" />
                </div>
                
                <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-2">
                  {filterRating ? "No deliveries with this rating" : "No Delivery History"}
                </h3>
                
                <p className="text-neutral-600 dark:text-neutral-400 text-center mb-6 max-w-md">
                  {filterRating 
                    ? "Try adjusting your filter to see more deliveries."
                    : "You haven't received any deliveries yet. Start shopping to see your delivery history here."
                  }
                </p>
                
                {filterRating ? (
                  <Button onClick={() => setFilterRating(null)}>
                    Clear Filter
                  </Button>
                ) : (
                  <Link href="/products">
                    <Button>
                      Start Shopping
                    </Button>
                  </Link>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Additional Actions */}
        <div className="mt-10 flex justify-center gap-4">
          <Link href="/track">
            <Button size="lg" variant="outline">
              <Truck className="w-5 h-5 mr-2" />
              Track a Package
            </Button>
          </Link>
          <Link href="/orders">
            <Button size="lg" variant="outline">
              <Package className="w-5 h-5 mr-2" />
              View All Orders
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
