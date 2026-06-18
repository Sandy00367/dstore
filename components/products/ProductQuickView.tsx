'use client';

import { X, Star, ShoppingCart, Heart, Plus, Minus } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { useStore, Product } from '@/context/StoreContext';
import Link from 'next/link';

interface ProductQuickViewProps {
  product: Product;
  onClose: () => void;
}

export function ProductQuickView({ product, onClose }: ProductQuickViewProps) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart, addToWishlist, isInWishlist } = useStore();

  const handleAddToCart = () => {
    addToCart(product, quantity);
    onClose();
  };

  const handleWishlist = () => {
    addToWishlist(product);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white dark:bg-neutral-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white dark:bg-neutral-700 rounded-full shadow-lg hover:bg-neutral-100 dark:hover:bg-neutral-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid md:grid-cols-2 gap-6 p-6">
          {/* Product Image */}
          <div>
            <div className="aspect-square bg-gradient-to-br from-blue-100 to-purple-100 dark:from-neutral-700 dark:to-neutral-600 rounded-xl"></div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            {product.badge && (
              <div className={`inline-block self-start px-3 py-1 ${product.badgeColor || 'bg-blue-600'} text-white text-xs font-bold rounded-full mb-3`}>
                {product.badge}
              </div>
            )}

            <h2 className="text-2xl sm:text-3xl font-bold mb-3 text-neutral-900 dark:text-white">
              {product.name}
            </h2>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-1">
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
              </div>
              <span className="text-sm text-neutral-600 dark:text-neutral-400">
                ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-4">
              <span className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                ${product.price.toFixed(2)}
              </span>
              {product.oldPrice && (
                <>
                  <span className="text-xl text-neutral-400 line-through">
                    ${product.oldPrice.toFixed(2)}
                  </span>
                  <span className="px-2 py-1 bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400 rounded-full text-sm font-semibold">
                    {Math.round((1 - product.price / product.oldPrice) * 100)}% OFF
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="text-neutral-600 dark:text-neutral-400 mb-6 leading-relaxed">
              {product.description ||
                'Experience premium quality with this exceptional product. Crafted with attention to detail and built to last.'}
            </p>

            {/* Quantity */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">
                Quantity
              </label>
              <div className="flex items-center gap-4">
                <div className="flex items-center border-2 border-primary-200 dark:border-primary-800 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-primary-50 dark:hover:bg-primary-900/20"
                  >
                    <Minus className="w-4 h-4 text-primary-600" />
                  </button>
                  <span className="px-4 font-bold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 hover:bg-primary-50 dark:hover:bg-primary-900/20"
                  >
                    <Plus className="w-4 h-4 text-primary-600" />
                  </button>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-4">
              <Button
                size="lg"
                className="flex-1"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="px-4"
                onClick={handleWishlist}
              >
                <Heart
                  className={`w-5 h-5 ${
                    isInWishlist(product.id)
                      ? 'fill-red-500 text-red-500'
                      : ''
                  }`}
                />
              </Button>
            </div>

            {/* View Full Details */}
            <Link href={`/products/${product.id}`}>
              <Button
                size="lg"
                variant="ghost"
                fullWidth
                onClick={onClose}
              >
                View Full Details
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
