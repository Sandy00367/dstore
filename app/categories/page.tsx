'use client';

import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Search, Heart, ShoppingCart, User, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function CategoriesPage() {
  const categories = [
    { 
      id: 1, 
      name: 'Electronics', 
      description: 'Laptops, phones, accessories', 
      count: 2547, 
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500&h=400&fit=crop'
    },
    { 
      id: 2, 
      name: 'Fashion', 
      description: 'Clothing, shoes, jewelry', 
      count: 3891, 
      image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=500&h=400&fit=crop'
    },
    { 
      id: 3, 
      name: 'Home & Living', 
      description: 'Furniture, decor, kitchen', 
      count: 1234, 
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=400&fit=crop'
    },
    { 
      id: 4, 
      name: 'Sports & Outdoor', 
      description: 'Equipment, apparel, gear', 
      count: 987, 
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&h=400&fit=crop'
    },
    { 
      id: 5, 
      name: 'Beauty & Health', 
      description: 'Skincare, makeup, wellness', 
      count: 1456, 
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&h=400&fit=crop'
    },
    { 
      id: 6, 
      name: 'Books & Media', 
      description: 'Books, music, movies', 
      count: 789, 
      image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500&h=400&fit=crop'
    },
    { 
      id: 7, 
      name: 'Toys & Games', 
      description: 'Kids toys, board games', 
      count: 654, 
      image: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=500&h=400&fit=crop'
    },
    { 
      id: 8, 
      name: 'Automotive', 
      description: 'Parts, accessories, tools', 
      count: 432, 
      image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=500&h=400&fit=crop'
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900">
      {/* Header */}
      <header className="sticky top-0 bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="text-3xl font-bold text-neutral-900 dark:text-white">
              SD<span className="text-primary-600">Store</span>
            </Link>
            
            <nav className="hidden lg:flex items-center gap-6">
              <Link href="/products" className="text-neutral-700 dark:text-neutral-300 hover:text-primary-600 font-medium">Shop All</Link>
              <Link href="/categories" className="text-primary-600 font-medium">Categories</Link>
            </nav>

            <div className="flex items-center gap-4">
              <Link href="/cart" className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors relative">
                <ShoppingCart className="w-6 h-6 text-neutral-700 dark:text-neutral-300" />
                <span className="absolute -top-1 -right-1 bg-primary-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">0</span>
              </Link>
              <Button size="sm" className="hidden sm:flex">
                <User className="w-4 h-4 mr-2" />
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 text-neutral-900 dark:text-white">
            Browse Categories
          </h1>
          <p className="text-xl text-neutral-600 dark:text-neutral-400">
            Explore our wide range of products across different categories
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link key={category.id} href="/products">
              <Card className="group hover:shadow-2xl transition-all duration-300 border border-neutral-200 dark:border-neutral-800 h-full overflow-hidden">
                <CardContent className="p-0">
                  <div className="h-48 rounded-t-lg overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                    <img 
                      src={category.image} 
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold mb-2 text-neutral-900 dark:text-white group-hover:text-blue-600 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                      {category.description}
                    </p>
                    <p className="text-sm text-neutral-500 mb-4 font-semibold">
                      {category.count.toLocaleString()} products
                    </p>
                    <div className="flex items-center text-blue-600 font-semibold group-hover:text-blue-700">
                      Shop Now
                      <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
