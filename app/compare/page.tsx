'use client';

import { useEffect, useState } from 'react';
import { useStore } from '@/context/StoreContext';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { X, Star, ShoppingCart, Heart, Plus } from 'lucide-react';
import Link from 'next/link';

export default function ComparePage() {
  const { comparison, removeFromComparison, addToCart, addToWishlist, isInWishlist, addToast } = useStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  if (comparison.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-neutral-200 dark:bg-neutral-700 rounded-full flex items-center justify-center">
              <Plus className="w-8 h-8 text-neutral-400" />
            </div>
            <h1 className="text-3xl font-bold mb-4">No products to compare</h1>
            <p className="text-neutral-600 dark:text-neutral-400 mb-6">
              Add products to comparison to see them side by side
            </p>
            <Link href="/products">
              <Button size="lg">Browse Products</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const features = Array.from(
    new Set(comparison.flatMap(product => product.features || []))
  );

  const specs = Array.from(
    new Set(comparison.flatMap(product => 
      product.specifications ? Object.keys(product.specifications) : []
    ))
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
        <div className="mb-10">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl flex items-center justify-center shadow-lg">
              <Plus className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold text-neutral-900 dark:text-white">
                Product Comparison
              </h1>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 mt-1">
                Compare {comparison.length} {comparison.length === 1 ? 'product' : 'products'} side by side
              </p>
            </div>
          </div>
        </div>

        {/* Mobile Warning */}
        <div className="lg:hidden mb-8 p-6 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 border-2 border-yellow-300 dark:border-yellow-700 rounded-2xl shadow-lg">
          <p className="font-bold text-yellow-800 dark:text-yellow-200 flex items-center gap-2">
            💡 <span>Tip: Rotate your device or use a larger screen for better comparison experience</span>
          </p>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto">
          <div className="inline-block min-w-full">
            <div className="grid gap-4" style={{ gridTemplateColumns: `200px repeat(${comparison.length}, minmax(250px, 1fr))` }}>
              {/* Header Row - Product Cards */}
              <div></div>
              {comparison.map((product) => (
                <Card key={product.id} className="shadow-2xl border-2 border-neutral-100 dark:border-neutral-700 hover:border-primary-300 transition-all duration-300">
                  <CardContent className="p-6">
                    <button
                      onClick={() => removeFromComparison(product.id)}
                      className="absolute top-2 right-2 w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center hover:bg-red-700 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <Link href={`/products/${product.id}`}>
                      <div className="aspect-square bg-gradient-to-br from-neutral-100 to-neutral-200 dark:from-neutral-700 dark:to-neutral-800 rounded-lg mb-3 flex items-center justify-center">
                        <span className="text-2xl font-bold text-neutral-400">
                          {product.name.substring(0, 2)}
                        </span>
                      </div>
                    </Link>
                    <Link href={`/products/${product.id}`}>
                      <h3 className="font-bold mb-2 hover:text-primary-600 line-clamp-2">
                        {product.name}
                      </h3>
                    </Link>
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
                        ({product.reviews})
                      </span>
                    </div>
                    <div className="mb-3">
                      <span className="text-2xl font-bold text-primary-600">
                        ${product.price.toFixed(2)}
                      </span>
                      {product.oldPrice && (
                        <span className="text-sm text-neutral-400 line-through ml-2">
                          ${product.oldPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        fullWidth
                        onClick={() => addToCart(product, 1)}
                      >
                        <ShoppingCart className="w-4 h-4 mr-1" />
                        Add
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => addToWishlist(product)}
                      >
                        <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-red-500 text-red-500' : ''}`} />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Category */}
              <div className="font-bold py-5 px-4 bg-white dark:bg-neutral-800 rounded-xl flex items-center shadow-md border-2 border-neutral-100 dark:border-neutral-700">
                Category
              </div>
              {comparison.map((product) => (
                <div key={`cat-${product.id}`} className="py-5 px-4 bg-white dark:bg-neutral-800 rounded-xl flex items-center shadow-md border-2 border-neutral-100 dark:border-neutral-700">
                  {product.category}
                </div>
              ))}

              {/* Stock Status */}
              <div className="font-bold py-5 px-4 bg-white dark:bg-neutral-800 rounded-xl flex items-center shadow-md border-2 border-neutral-100 dark:border-neutral-700">
                Availability
              </div>
              {comparison.map((product) => (
                <div key={`stock-${product.id}`} className="py-4 px-3 bg-white dark:bg-neutral-800 rounded-lg flex items-center">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    product.inStock
                      ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
                      : 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
                  }`}>
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>
              ))}

              {/* Description */}
              <div className="font-bold py-4 px-3 bg-white dark:bg-neutral-800 rounded-lg flex items-center">
                Description
              </div>
              {comparison.map((product) => (
                <div key={`desc-${product.id}`} className="py-4 px-3 bg-white dark:bg-neutral-800 rounded-lg">
                  <p className="text-sm text-neutral-700 dark:text-neutral-300 line-clamp-3">
                    {product.description}
                  </p>
                </div>
              ))}

              {/* Features Section */}
              {features.length > 0 && (
                <>
                  <div className="col-span-full">
                    <h2 className="text-xl font-bold mt-6 mb-4">Features</h2>
                  </div>
                  
                  {features.map((feature) => (
                    <>
                      <div key={`feature-label-${feature}`} className="font-medium py-3 px-3 bg-white dark:bg-neutral-800 rounded-lg flex items-center text-sm">
                        {feature}
                      </div>
                      {comparison.map((product) => {
                        const hasFeature = product.features?.includes(feature);
                        return (
                          <div key={`feature-${product.id}-${feature}`} className="py-3 px-3 bg-white dark:bg-neutral-800 rounded-lg flex items-center justify-center">
                            {hasFeature ? (
                              <span className="text-green-600 font-bold text-xl">✓</span>
                            ) : (
                              <span className="text-red-600 font-bold text-xl">✗</span>
                            )}
                          </div>
                        );
                      })}
                    </>
                  ))}
                </>
              )}

              {/* Specifications Section */}
              {specs.length > 0 && (
                <>
                  <div className="col-span-full">
                    <h2 className="text-xl font-bold mt-6 mb-4">Specifications</h2>
                  </div>
                  
                  {specs.map((spec) => (
                    <>
                      <div key={`spec-label-${spec}`} className="font-medium py-3 px-3 bg-white dark:bg-neutral-800 rounded-lg flex items-center text-sm">
                        {spec}
                      </div>
                      {comparison.map((product) => {
                        const value = product.specifications?.[spec];
                        return (
                          <div key={`spec-${product.id}-${spec}`} className="py-3 px-3 bg-white dark:bg-neutral-800 rounded-lg flex items-center text-sm">
                            {value || '-'}
                          </div>
                        );
                      })}
                    </>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-12 flex flex-wrap gap-6 justify-center">
          <Button size="lg" onClick={() => {
            comparison.forEach(product => addToCart(product, 1));
            addToast('All products added to cart!', 'success');
          }} className="px-10 py-4 text-lg font-bold shadow-2xl bg-gradient-to-r from-green-600 to-emerald-600">
            <ShoppingCart className="w-6 h-6 mr-3" />
            Add All to Cart
          </Button>
          <Link href="/products">
            <Button size="lg" variant="outline" className="px-10 py-4 text-lg font-bold shadow-xl">
              Browse More Products
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
