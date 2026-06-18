'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Clock, ChevronLeft, ChevronRight, Star, Heart } from 'lucide-react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';

interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  rating: number;
  image?: string;
}

export function RecentlyViewed() {
  const { recentlyViewed } = useStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    // Use recently viewed products directly
    setProducts(recentlyViewed.slice(0, 6));
  }, [recentlyViewed]);

  if (products.length === 0) return null;

  const itemsPerPage = typeof window !== 'undefined' && window.innerWidth < 768 ? 1 : 
                       typeof window !== 'undefined' && window.innerWidth < 1024 ? 2 : 4;
  const maxIndex = Math.max(0, products.length - itemsPerPage);

  const handlePrev = () => {
    setCurrentIndex(Math.max(0, currentIndex - 1));
  };

  const handleNext = () => {
    setCurrentIndex(Math.min(maxIndex, currentIndex + 1));
  };

  return (
    <div className="py-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
            <Clock className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">
              Recently Viewed
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Products you've looked at
            </p>
          </div>
        </div>

        {/* Navigation Arrows */}
        {products.length > itemsPerPage && (
          <div className="flex gap-2">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="w-10 h-10 bg-white dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 rounded-lg flex items-center justify-center hover:border-primary-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex >= maxIndex}
              className="w-10 h-10 bg-white dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 rounded-lg flex items-center justify-center hover:border-primary-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {/* Products Carousel */}
      <div className="relative overflow-hidden">
        <div
          className="flex gap-6 transition-transform duration-300 ease-out"
          style={{
            transform: `translateX(-${currentIndex * (100 / itemsPerPage + 1.5)}%)`,
          }}
        >
          {products.map((product) => (
            <Card 
              key={product.id}
              className="flex-shrink-0 group hover:shadow-2xl transition-all duration-300 border-2 border-neutral-200 dark:border-neutral-700 hover:border-primary-500 overflow-hidden"
              style={{ width: `calc(${100 / itemsPerPage}% - ${(itemsPerPage - 1) * 1.5}rem / ${itemsPerPage})` }}
            >
              <CardContent className="p-0">
                <Link href={`/products/${product.id}`}>
                  <div className="relative overflow-hidden">
                    <div className="aspect-square bg-gradient-to-br from-purple-100 to-pink-100 dark:from-neutral-700 dark:to-neutral-600 group-hover:scale-105 transition-transform duration-300"></div>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                      }}
                      className="absolute top-3 right-3 p-2 bg-white dark:bg-neutral-800 rounded-full shadow-xl opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110"
                    >
                      <Heart className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                </Link>
                <div className="p-4">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-neutral-300'
                        }`}
                      />
                    ))}
                    <span className="text-xs text-neutral-600 dark:text-neutral-400 ml-1">
                      {product.rating}
                    </span>
                  </div>
                  <Link href={`/products/${product.id}`}>
                    <h3 className="font-bold text-neutral-900 dark:text-white mb-2 hover:text-primary-600 transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                  </Link>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xl font-bold text-primary-600">
                      ${product.price.toFixed(2)}
                    </span>
                    {product.oldPrice && (
                      <span className="text-sm text-neutral-500 dark:text-neutral-400 line-through">
                        ${product.oldPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                  <Button size="sm" className="w-full">
                    View Product
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Pagination Dots */}
      {products.length > itemsPerPage && (
        <div className="flex justify-center gap-2 mt-6">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`w-2 h-2 rounded-full transition-all ${
                i === currentIndex
                  ? 'w-8 bg-primary-600'
                  : 'bg-neutral-300 dark:bg-neutral-600 hover:bg-neutral-400'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
