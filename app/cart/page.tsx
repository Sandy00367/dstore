'use client';

import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Search, Heart, ShoppingCart, User, X, Minus, Plus, ArrowLeft, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function CartPage() {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Premium Wireless Headphones', price: 149.99, quantity: 1 },
    { id: 2, name: 'Smart Fitness Watch Pro', price: 299.99, quantity: 1 },
  ]);

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems(items => items.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  const removeItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 50 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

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
            </nav>

            <div className="flex items-center gap-2 sm:gap-4">
              <Button size="sm" className="hidden sm:flex">
                <User className="w-4 h-4 mr-2" />
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-4 sm:py-6 lg:py-8">
        {/* Back Button */}
        <Link href="/products" className="inline-flex items-center gap-2 text-sm sm:text-base text-neutral-600 hover:text-primary-600 mb-4 sm:mb-6 lg:mb-8">
          <ArrowLeft className="w-4 h-4" />
          Continue Shopping
        </Link>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 lg:mb-8 text-neutral-900 dark:text-white">Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <Card className="text-center py-12 sm:py-16">
            <CardContent>
              <ShoppingCart className="w-16 h-16 sm:w-24 sm:h-24 mx-auto mb-4 text-neutral-300" />
              <h2 className="text-xl sm:text-2xl font-bold mb-2">Your cart is empty</h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 mb-6">
                Add some products to get started
              </p>
              <Link href="/products">
                <Button size="lg">Browse Products</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <Card className="shadow-xl border-0">
                <CardContent className="p-0">
                  {cartItems.map((item, index) => (
                    <div
                      key={item.id}
                      className={`p-4 sm:p-6 flex flex-col sm:flex-row gap-4 sm:gap-6 ${index !== cartItems.length - 1 ? 'border-b border-neutral-200 dark:border-neutral-700' : ''}`}
                    >
                      {/* Product Image */}
                      <div className="w-full h-48 sm:w-24 sm:h-24 lg:w-32 lg:h-32 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-neutral-700 dark:to-neutral-600 rounded-lg flex-shrink-0"></div>
                      
                      {/* Product Details */}
                      <div className="flex-1">
                        <div className="flex justify-between mb-2">
                          <Link href={`/products/${item.id}`}>
                            <h3 className="font-bold text-base sm:text-lg hover:text-primary-600 dark:text-white">{item.name}</h3>
                          </Link>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded flex-shrink-0 transition-colors"
                          >
                            <X className="w-5 h-5 text-red-500" />
                          </button>
                        </div>
                        <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mb-3 sm:mb-4">
                          Color: Black | Size: Medium
                        </p>
                        
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
                          {/* Quantity */}
                          <div className="flex items-center border-2 border-primary-200 dark:border-primary-800 rounded-lg overflow-hidden">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-2 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
                            >
                              <Minus className="w-4 h-4 text-primary-600" />
                            </button>
                            <span className="px-4 font-bold text-lg">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-2 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
                            >
                              <Plus className="w-4 h-4 text-primary-600" />
                            </button>
                          </div>
                          
                          {/* Price */}
                          <p className="text-xl sm:text-2xl font-bold text-primary-600 dark:text-primary-400">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div>
              <Card className="lg:sticky lg:top-24 shadow-xl border-0 bg-gradient-to-br from-white to-blue-50 dark:from-neutral-800 dark:to-neutral-700">
                <CardContent className="p-4 sm:p-6">
                  <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-neutral-900 dark:text-white">Order Summary</h2>
                  
                  <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
                    <div className="flex justify-between text-sm sm:text-base">
                      <span className="text-neutral-600 dark:text-neutral-400">Subtotal</span>
                      <span className="font-bold text-neutral-900 dark:text-white">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm sm:text-base">
                      <span className="text-neutral-600 dark:text-neutral-400">Shipping</span>
                      <span className="font-bold">
                        {shipping === 0 ? (
                          <span className="text-green-600 font-bold">FREE</span>
                        ) : (
                          <span className="text-neutral-900 dark:text-white">${shipping.toFixed(2)}</span>
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm sm:text-base">
                      <span className="text-neutral-600 dark:text-neutral-400">Tax</span>
                      <span className="font-bold text-neutral-900 dark:text-white">${tax.toFixed(2)}</span>
                    </div>
                    <div className="border-t-2 border-neutral-200 dark:border-neutral-600 pt-3 sm:pt-4">
                      <div className="flex justify-between text-lg sm:text-xl">
                        <span className="font-bold text-neutral-900 dark:text-white">Total</span>
                        <span className="font-bold text-primary-600 dark:text-primary-400 text-2xl">${total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {shipping > 0 && (
                    <div className="bg-gradient-to-r from-orange-100 to-yellow-100 dark:from-orange-900/30 dark:to-yellow-900/30 border-2 border-orange-300 dark:border-orange-700 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6">
                      <p className="text-xs sm:text-sm text-orange-700 dark:text-orange-400 font-bold text-center">
                        Add ${(50 - subtotal).toFixed(2)} more to get <span className="text-green-600">FREE SHIPPING</span> 🎉
                      </p>
                    </div>
                  )}

                  <Link href="/checkout">
                    <Button size="lg" fullWidth className="mb-3 sm:mb-4 font-bold text-base shadow-xl">
                      Proceed to Checkout
                    </Button>
                  </Link>
                  
                  <Link href="/products">
                    <Button size="lg" fullWidth variant="outline" className="font-bold">
                      Continue Shopping
                    </Button>
                  </Link>

                  <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-neutral-200 dark:border-neutral-600">
                    <div className="flex items-center justify-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-green-600" />
                      <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 font-semibold">
                        Secure checkout powered by Stripe
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
