'use client';

import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { 
  Package, ShoppingBag, Heart, TruckIcon, Settings, 
  User, CreditCard, MapPin, Bell, LogOut, ChevronRight,
  Star, ShoppingCart, Clock, CheckCircle2
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const router = useRouter();

  const handleLogout = () => {
    // Clear any auth tokens here
    router.push('/');
  };

  // Recommended products with actual content
  const recommendedProducts = [
    {
      id: 1,
      name: 'Wireless Noise Cancelling Headphones',
      price: 299.99,
      rating: 4.5,
      reviews: 1234,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop'
    },
    {
      id: 2,
      name: 'Premium Leather Wallet',
      price: 79.99,
      rating: 4.8,
      reviews: 856,
      image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop'
    },
    {
      id: 3,
      name: 'Smart Fitness Watch',
      price: 249.99,
      rating: 4.6,
      reviews: 2041,
      image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop'
    },
    {
      id: 4,
      name: 'Portable Bluetooth Speaker',
      price: 129.99,
      rating: 4.7,
      reviews: 1567,
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop'
    }
  ];

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900">
      {/* Header */}
      <header className="bg-white dark:bg-neutral-800 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-neutral-900 dark:text-white">
              SD<span className="text-blue-600">Store</span>
            </Link>
            <div className="flex items-center gap-3">
              <Link href="/products">
                <Button variant="outline" size="sm" className="hidden sm:flex">
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Continue Shopping
                </Button>
              </Link>
              <button 
                onClick={handleLogout} 
                className="flex items-center gap-2 px-3 py-2 text-sm text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-lg transition-colors"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Welcome Section */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white mb-2">
            Welcome Back, John!
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
            Manage your orders, track shipments, and explore personalized recommendations
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
          <Card className="bg-white dark:bg-neutral-800 shadow-sm hover:shadow-md transition-shadow border-0">
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center shrink-0">
                  <Package className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-neutral-900 dark:text-white">12</div>
                  <div className="text-xs font-medium text-neutral-600 dark:text-neutral-400">Total Orders</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-neutral-800 shadow-sm hover:shadow-md transition-shadow border-0">
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center shrink-0">
                  <TruckIcon className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-neutral-900 dark:text-white">3</div>
                  <div className="text-xs font-medium text-neutral-600 dark:text-neutral-400">In Transit</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-neutral-800 shadow-sm hover:shadow-md transition-shadow border-0">
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center shrink-0">
                  <Heart className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-neutral-900 dark:text-white">24</div>
                  <div className="text-xs font-medium text-neutral-600 dark:text-neutral-400">Wishlist</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-neutral-800 shadow-sm hover:shadow-md transition-shadow border-0">
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center shrink-0">
                  <ShoppingBag className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-neutral-900 dark:text-white">5</div>
                  <div className="text-xs font-medium text-neutral-600 dark:text-neutral-400">In Cart</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Recent Orders */}
            <Card className="bg-white dark:bg-neutral-800 shadow-sm border-0">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-lg font-bold text-neutral-900 dark:text-white">Recent Orders</h2>
                  <Link href="/orders">
                    <Button variant="outline" size="sm">
                      View All
                    </Button>
                  </Link>
                </div>
                <div className="space-y-3">
                  {[
                    { id: '#ORD-1234', date: 'Jan 15, 2026', status: 'Delivered', amount: '$149.99', items: 'Premium Wireless Headphones', icon: CheckCircle2, statusColor: 'text-green-700 bg-green-100 dark:bg-green-900/30' },
                    { id: '#ORD-1233', date: 'Jan 12, 2026', status: 'In Transit', amount: '$89.99', items: 'Designer Leather Backpack', icon: TruckIcon, statusColor: 'text-blue-700 bg-blue-100 dark:bg-blue-900/30' },
                    { id: '#ORD-1232', date: 'Jan 10, 2026', status: 'Processing', amount: '$299.99', items: 'Smart Fitness Watch Pro', icon: Clock, statusColor: 'text-yellow-700 bg-yellow-100 dark:bg-yellow-900/30' },
                  ].map((order) => {
                    const StatusIcon = order.icon;
                    return (
                      <div key={order.id} className="p-4 bg-neutral-50 dark:bg-neutral-700/50 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2 flex-wrap">
                              <span className="font-bold text-sm text-neutral-900 dark:text-white">{order.id}</span>
                              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 ${order.statusColor}`}>
                                <StatusIcon className="w-3 h-3" />
                                {order.status}
                              </span>
                            </div>
                            <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">{order.items}</p>
                            <p className="text-xs text-neutral-500 dark:text-neutral-400">{order.date}</p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="text-lg font-bold text-neutral-900 dark:text-white mb-1">{order.amount}</p>
                            <Link href={`/orders/${order.id}`} className="text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline whitespace-nowrap">
                              Details →
                            </Link>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Recommended Products */}
            <Card className="bg-white dark:bg-neutral-800 shadow-sm border-0">
              <CardContent className="p-5">
                <h2 className="text-lg font-bold text-neutral-900 dark:text-white mb-5">Recommended for You</h2>
                <div className="grid grid-cols-2 gap-4">
                  {recommendedProducts.map((product) => (
                    <Link key={product.id} href={`/products/${product.id}`} className="group block">
                      <div className="bg-white dark:bg-neutral-700 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-neutral-200 dark:border-neutral-600">
                        {/* Product Image */}
                        <div className="relative w-full h-48 bg-neutral-100 dark:bg-neutral-600 overflow-hidden">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        </div>
                        {/* Product Info */}
                        <div className="p-4">
                          <h3 className="font-semibold text-sm text-neutral-900 dark:text-white mb-2 line-clamp-2 h-10 group-hover:text-blue-600 transition-colors">
                            {product.name}
                          </h3>
                          <div className="flex items-center gap-1 mb-3">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3.5 h-3.5 ${
                                  i < Math.floor(product.rating)
                                    ? 'text-yellow-500 fill-yellow-500'
                                    : 'text-neutral-300 dark:text-neutral-600'
                                }`}
                              />
                            ))}
                            <span className="text-xs text-neutral-600 dark:text-neutral-400 ml-1">
                              ({product.reviews.toLocaleString()})
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <p className="text-xl font-bold text-blue-600">${product.price}</p>
                            <button 
                              onClick={(e) => {
                                e.preventDefault();
                                // Add to cart logic
                              }}
                              className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                            >
                              <ShoppingCart className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Account Menu */}
            <Card className="bg-white dark:bg-neutral-800 shadow-sm border-0">
              <CardContent className="p-5">
                <h2 className="text-base font-bold text-neutral-900 dark:text-white mb-4">My Account</h2>
                <div className="space-y-1">
                  {[
                    { href: '/profile', icon: User, label: 'Profile' },
                    { href: '/orders', icon: Package, label: 'Orders' },
                    { href: '/wishlist', icon: Heart, label: 'Wishlist' },
                    { href: '/profile', icon: MapPin, label: 'Addresses' },
                    { href: '/profile', icon: CreditCard, label: 'Payment' },
                    { href: '/profile', icon: Settings, label: 'Settings' },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link key={item.label} href={item.href} className="flex items-center justify-between p-3 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-lg transition-colors group">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-neutral-100 dark:bg-neutral-700 rounded-lg flex items-center justify-center group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30 transition-colors">
                            <Icon className="w-4 h-4 text-neutral-600 group-hover:text-blue-600 dark:text-neutral-400" />
                          </div>
                          <span className="text-sm font-medium text-neutral-900 dark:text-white">{item.label}</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-600 dark:group-hover:text-neutral-300" />
                      </Link>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Notifications */}
            <Card className="bg-white dark:bg-neutral-800 shadow-sm border-0">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-bold text-neutral-900 dark:text-white">Notifications</h2>
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                    <Bell className="w-4 h-4 text-blue-600" />
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-neutral-900 dark:text-white mb-1">Order Delivered</p>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">Order #ORD-1234 delivered successfully</p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-500 mt-1">2 hours ago</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                    <div className="flex items-start gap-2">
                      <TruckIcon className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-neutral-900 dark:text-white mb-1">Order Shipped</p>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">Order #ORD-1233 is on the way</p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-500 mt-1">1 day ago</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 bg-neutral-50 dark:bg-neutral-700/50 rounded-lg">
                    <div className="flex items-start gap-2">
                      <ShoppingBag className="w-4 h-4 text-neutral-600 mt-0.5 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-neutral-900 dark:text-white mb-1">New Deals!</p>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">Check out latest offers</p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-500 mt-1">3 days ago</p>
                      </div>
                    </div>
                  </div>
                </div>
                <Link href="/profile" className="block text-center text-sm font-semibold text-blue-600 hover:text-blue-700 mt-4">
                  View All
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
