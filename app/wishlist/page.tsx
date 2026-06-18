'use client';

import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Heart, ShoppingCart, X, Star } from "lucide-react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist, addToCart } = useStore();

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
              <Link href="/products" className="text-neutral-700 dark:text-neutral-300 hover:text-primary-600 font-medium">Shop All</Link>
              <Link href="/categories" className="text-neutral-700 dark:text-neutral-300 hover:text-primary-600 font-medium">Categories</Link>
              <Link href="/wishlist" className="text-primary-600 font-medium">Wishlist</Link>
            </nav>

            <div className="flex items-center gap-2 sm:gap-4">
              <Link href="/cart">
                <Button size="sm">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Cart
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-4 sm:py-6 lg:py-8">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2 text-neutral-900 dark:text-white">
            My Wishlist
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved
          </p>
        </div>

        {wishlist.length === 0 ? (
          <Card className="text-center py-16 border-0 shadow-xl bg-white dark:bg-neutral-800">
            <CardContent>
              <Heart className="w-24 h-24 mx-auto mb-4 text-neutral-300" />
              <h2 className="text-2xl font-bold mb-2 text-neutral-900 dark:text-white">
                Your wishlist is empty
              </h2>
              <p className="text-neutral-600 dark:text-neutral-400 mb-6">
                Start adding products you love!
              </p>
              <Link href="/products">
                <Button size="lg">Browse Products</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {wishlist.map((product) => (
              <Card
                key={product.id}
                className="group hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden bg-white dark:bg-neutral-800 hover:-translate-y-2"
              >
                <CardContent className="p-0">
                  <Link href={`/products/${product.id}`}>
                    <div className="relative">
                      <div className="aspect-square bg-gradient-to-br from-blue-100 to-purple-100 dark:from-neutral-700 dark:to-neutral-600"></div>
                      {product.badge && (
                        <div className={`absolute top-3 left-3 ${product.badgeColor || 'bg-blue-600'} text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg`}>
                          {product.badge}
                        </div>
                      )}
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          removeFromWishlist(product.id);
                        }}
                        className="absolute top-3 right-3 p-2 bg-white dark:bg-neutral-800 rounded-full shadow-xl hover:scale-110 transition-transform"
                      >
                        <X className="w-4 h-4 text-red-500" />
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
                      <span className="text-sm text-neutral-500 ml-1 font-semibold">
                        ({product.reviews})
                      </span>
                    </div>
                    <Link href={`/products/${product.id}`}>
                      <h4 className="font-bold text-base text-neutral-900 dark:text-white mb-3 line-clamp-2 hover:text-primary-600">
                        {product.name}
                      </h4>
                    </Link>
                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                        ${product.price.toFixed(2)}
                      </span>
                      {product.oldPrice && (
                        <span className="text-sm text-neutral-400 line-through">
                          ${product.oldPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                    <Button
                      fullWidth
                      size="sm"
                      onClick={() => addToCart(product)}
                      className="font-bold shadow-lg"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
