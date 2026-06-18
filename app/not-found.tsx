import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Home, Search, Package, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center">
        {/* 404 Illustration */}
        <div className="mb-8">
          <div className="relative inline-block">
            <div className="text-[150px] sm:text-[200px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-purple-600 leading-none">
              404
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <Package className="w-20 h-20 sm:w-32 sm:h-32 text-neutral-300 dark:text-neutral-700 animate-pulse" />
            </div>
          </div>
        </div>

        {/* Error Message */}
        <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
          Page Not Found
        </h1>
        <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8 max-w-md mx-auto">
          Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Link href="/">
            <Button size="lg" className="w-full sm:w-auto">
              <Home className="w-5 h-5 mr-2" />
              Back to Home
            </Button>
          </Link>
          <Link href="/products">
            <Button size="lg" variant="outline" className="w-full sm:w-auto">
              <Package className="w-5 h-5 mr-2" />
              Browse Products
            </Button>
          </Link>
        </div>

        {/* Quick Links */}
        <div className="bg-white dark:bg-neutral-800 rounded-2xl p-8 shadow-xl border-2 border-neutral-200 dark:border-neutral-700">
          <h2 className="text-xl font-bold mb-6 text-neutral-900 dark:text-white">
            Quick Links
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <Link 
              href="/"
              className="p-4 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-colors group"
            >
              <Home className="w-6 h-6 mx-auto mb-2 text-primary-600 group-hover:scale-110 transition-transform" />
              <p className="text-sm font-medium">Home</p>
            </Link>
            <Link 
              href="/products"
              className="p-4 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-colors group"
            >
              <Package className="w-6 h-6 mx-auto mb-2 text-primary-600 group-hover:scale-110 transition-transform" />
              <p className="text-sm font-medium">Products</p>
            </Link>
            <Link 
              href="/search"
              className="p-4 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-colors group"
            >
              <Search className="w-6 h-6 mx-auto mb-2 text-primary-600 group-hover:scale-110 transition-transform" />
              <p className="text-sm font-medium">Search</p>
            </Link>
            <Link 
              href="/orders"
              className="p-4 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-colors group"
            >
              <ArrowLeft className="w-6 h-6 mx-auto mb-2 text-primary-600 group-hover:scale-110 transition-transform" />
              <p className="text-sm font-medium">Orders</p>
            </Link>
          </div>
        </div>

        {/* Search Suggestion */}
        <div className="mt-8 text-sm text-neutral-500 dark:text-neutral-400">
          <p>Can't find what you're looking for?</p>
          <Link href="/search" className="text-primary-600 hover:text-primary-700 font-semibold">
            Try searching →
          </Link>
        </div>
      </div>
    </div>
  );
}
