'use client';

import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Search, Heart, ShoppingCart, User, Menu, Star, SlidersHorizontal, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function ProductsPage() {
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const products = [
    { id: 1, name: 'Wireless Noise Cancelling Headphones', price: 299.99, oldPrice: 399.99, rating: 4.8, reviews: 1234, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop' },
    { id: 2, name: 'Premium Leather Wallet', price: 79.99, oldPrice: 109.99, rating: 4.7, reviews: 856, image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=500&h=500&fit=crop' },
    { id: 3, name: 'Smart Fitness Watch', price: 249.99, oldPrice: 349.99, rating: 4.6, reviews: 2041, image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&h=500&fit=crop' },
    { id: 4, name: 'Portable Bluetooth Speaker', price: 129.99, oldPrice: 169.99, rating: 4.8, reviews: 1567, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop' },
    { id: 5, name: 'Designer Sunglasses', price: 189.99, oldPrice: 249.99, rating: 4.9, reviews: 923, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=500&fit=crop' },
    { id: 6, name: 'Leather Backpack', price: 149.99, oldPrice: 199.99, rating: 4.5, reviews: 678, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop' },
    { id: 7, name: 'Mechanical Keyboard', price: 159.99, oldPrice: 209.99, rating: 4.7, reviews: 1456, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=500&fit=crop' },
    { id: 8, name: 'Wireless Mouse', price: 69.99, oldPrice: 89.99, rating: 4.6, reviews: 892, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop' },
    { id: 9, name: 'USB-C Hub', price: 89.99, oldPrice: 119.99, rating: 4.8, reviews: 734, image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500&h=500&fit=crop' },
    { id: 10, name: 'Laptop Stand', price: 59.99, oldPrice: 79.99, rating: 4.9, reviews: 1123, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop' },
    { id: 11, name: 'Webcam HD 1080p', price: 119.99, oldPrice: 159.99, rating: 4.7, reviews: 567, image: 'https://images.unsplash.com/photo-1519558260268-cde7e03a0152?w=500&h=500&fit=crop' },
    { id: 12, name: 'Phone Tripod Stand', price: 39.99, oldPrice: 59.99, rating: 4.8, reviews: 1890, image: 'https://images.unsplash.com/photo-1606986628738-dc395b46ce79?w=500&h=500&fit=crop' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900">
      {/* Header */}
      <header className="sticky top-0 bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <Link href="/" className="text-xl sm:text-2xl lg:text-3xl font-bold text-neutral-900 dark:text-white">
              SD<span className="text-primary-600">Store</span>
            </Link>
            
            <nav className="hidden lg:flex items-center gap-6">
              <Link href="/products" className="text-primary-600 font-medium">Shop All</Link>
              <Link href="/categories" className="text-neutral-700 dark:text-neutral-300 hover:text-primary-600 font-medium">Categories</Link>
              <Link href="/" className="text-neutral-700 dark:text-neutral-300 hover:text-primary-600 font-medium">Deals</Link>
              <Link href="/" className="text-neutral-700 dark:text-neutral-300 hover:text-primary-600 font-medium">About</Link>
            </nav>

            <div className="hidden md:flex flex-1 max-w-xl mx-4 lg:mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  type="search"
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-2 sm:py-2.5 text-sm sm:text-base border border-neutral-300 dark:border-neutral-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-neutral-800"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
              <button className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors">
                <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-neutral-700 dark:text-neutral-300" />
              </button>
              <Link href="/cart" className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors relative">
                <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6 text-neutral-700 dark:text-neutral-300" />
                <span className="absolute -top-1 -right-1 bg-primary-600 text-white text-xs rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center font-semibold">0</span>
              </Link>
              <Button size="sm" className="hidden sm:flex">
                <User className="w-4 h-4 mr-2" />
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-4 sm:py-6 lg:py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs sm:text-sm mb-4 sm:mb-6">
          <Link href="/" className="text-neutral-600 hover:text-primary-600">Home</Link>
          <span className="text-neutral-400">/</span>
          <span className="text-neutral-900 dark:text-white font-medium">All Products</span>
        </div>

        <div className="flex gap-6 lg:gap-8">
          {/* Filters Sidebar */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <Card className="sticky top-24">
              <CardContent className="p-4 lg:p-6">
                <div className="flex items-center justify-between mb-4 lg:mb-6">
                  <h3 className="font-bold text-base lg:text-lg">Filters</h3>
                  <button className="text-primary-600 text-xs lg:text-sm">Clear All</button>
                </div>

                {/* Categories */}
                <div className="mb-4 lg:mb-6">
                  <h4 className="font-semibold mb-3 text-sm lg:text-base">Category</h4>
                  <div className="space-y-2">
                    {['All Products', 'Electronics', 'Fashion', 'Home & Living', 'Sports'].map((cat) => (
                      <label key={cat} className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="category" className="w-4 h-4 text-primary-600" defaultChecked={cat === 'All Products'} />
                        <span className="text-xs lg:text-sm">{cat}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-4 lg:mb-6">
                  <h4 className="font-semibold mb-3 text-sm lg:text-base">Price Range</h4>
                  <div className="space-y-2">
                    {[
                      { label: 'Under $50', value: [0, 50] },
                      { label: '$50 - $100', value: [50, 100] },
                      { label: '$100 - $200', value: [100, 200] },
                      { label: '$200+', value: [200, 9999] },
                    ].map((range) => (
                      <label key={range.label} className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 text-primary-600 rounded" />
                        <span className="text-xs lg:text-sm">{range.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Rating */}
                <div>
                  <h4 className="font-semibold mb-3 text-sm lg:text-base">Rating</h4>
                  <div className="space-y-2">
                    {[4, 3, 2, 1].map((rating) => (
                      <label key={rating} className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 text-primary-600 rounded" />
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-3 h-3 lg:w-4 lg:h-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-neutral-300'}`} />
                          ))}
                          <span className="text-xs lg:text-sm ml-1">& Up</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6 gap-3 sm:gap-4">
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
                Showing <span className="font-semibold text-neutral-900 dark:text-white">12</span> of <span className="font-semibold">120</span> products
              </p>
              <div className="flex items-center gap-2 sm:gap-4 w-full sm:w-auto">
                <button className="lg:hidden flex items-center gap-2 px-3 sm:px-4 py-2 border border-neutral-300 rounded-lg text-sm flex-1 sm:flex-none justify-center">
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                </button>
                <select className="px-3 sm:px-4 py-2 border border-neutral-300 dark:border-neutral-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-neutral-800 text-sm flex-1 sm:flex-none">
                  <option>Sort by: Featured</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest First</option>
                  <option>Best Rating</option>
                </select>
              </div>
            </div>

            {/* Products */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {products.map((product) => (
                <Card key={product.id} className="group hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden bg-white dark:bg-neutral-800 hover:-translate-y-2">
                  <CardContent className="p-0">
                    <Link href={`/products/${product.id}`}>
                      <div className="relative">
                        <div className="aspect-square bg-neutral-100 dark:bg-neutral-700 rounded-t-lg overflow-hidden">
                          <img 
                            src={product.image} 
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        </div>
                        <button 
                          onClick={(e) => { e.preventDefault(); }}
                          className="absolute top-2 sm:top-3 right-2 sm:right-3 p-1.5 sm:p-2 bg-white dark:bg-neutral-800 rounded-full shadow-xl opacity-0 group-hover:opacity-100 transition-all hover:scale-110"
                        >
                          <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
                        </button>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-t-lg"></div>
                      </div>
                    </Link>
                    <div className="p-3 sm:p-4">
                      <div className="flex items-center gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-3 h-3 sm:w-4 sm:h-4 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-neutral-300'}`} />
                        ))}
                        <span className="text-xs sm:text-sm text-neutral-500 ml-1 font-semibold">({product.reviews})</span>
                      </div>
                      <Link href={`/products/${product.id}`}>
                        <h4 className="font-bold text-sm sm:text-base text-neutral-900 dark:text-white mb-2 sm:mb-3 line-clamp-2 hover:text-primary-600">
                          {product.name}
                        </h4>
                      </Link>
                      <div className="flex items-baseline gap-2 mb-3 sm:mb-4">
                        <span className="text-xl sm:text-2xl font-bold text-primary-600 dark:text-primary-400">${product.price}</span>
                        <span className="text-xs sm:text-sm text-neutral-400 line-through font-semibold">${product.oldPrice}</span>
                        <span className="ml-auto text-xs font-bold text-green-600 bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded-full">
                          {Math.round((1 - product.price/product.oldPrice) * 100)}% OFF
                        </span>
                      </div>
                      <Button fullWidth size="sm" className="group-hover:bg-primary-700 text-xs sm:text-sm font-bold shadow-lg">
                        <ShoppingCart className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                        Add to Cart
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center items-center gap-1 sm:gap-2 mt-8 sm:mt-12 flex-wrap">
              <button className="px-3 sm:px-4 py-2 border border-neutral-300 rounded-lg hover:bg-neutral-100 disabled:opacity-50 text-sm" disabled>
                Previous
              </button>
              {[1, 2, 3, 4, 5].map((page) => (
                <button
                  key={page}
                  className={`px-3 sm:px-4 py-2 rounded-lg text-sm ${page === 1 ? 'bg-primary-600 text-white' : 'border border-neutral-300 hover:bg-neutral-100'}`}
                >
                  {page}
                </button>
              ))}
              <button className="px-3 sm:px-4 py-2 border border-neutral-300 rounded-lg hover:bg-neutral-100 text-sm">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
