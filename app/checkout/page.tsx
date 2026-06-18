'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/context/StoreContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent } from '@/components/ui/Card';
import { ShoppingCart, CreditCard, Package, CheckCircle, MapPin, ChevronRight, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { createOrder, type ShippingAddress } from '@/lib/api/orders';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, clearCart, addToast } = useStore();
  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  // Form data
  const [shippingData, setShippingData] = useState<ShippingAddress>({
    fullName: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    phone: '',
  });

  const [paymentMethod, setPaymentMethod] = useState('credit-card');
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
  });

  const TAX_RATE = 0.08; // 8% tax
  const SHIPPING_FEE = cartTotal >= 50 ? 0 : 5.99;
  const tax = cartTotal * TAX_RATE;
  const total = cartTotal + tax + SHIPPING_FEE;

  const steps = [
    { id: 1, name: 'Shipping', icon: MapPin },
    { id: 2, name: 'Payment', icon: CreditCard },
    { id: 3, name: 'Review', icon: Package },
    { id: 4, name: 'Confirmation', icon: CheckCircle },
  ];

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentStep(2);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentStep(3);
  };

  const handlePlaceOrder = async () => {
    setIsProcessing(true);

    try {
      await createOrder({
        userId: 1, // Mock user ID
        items: cart.map(item => ({
          productId: item.id,
          productName: item.name,
          price: item.price,
          quantity: item.quantity,
        })),
        shippingAddress: shippingData,
        paymentMethod: paymentMethod === 'credit-card' ? 'Credit Card' : 'PayPal',
        subtotal: cartTotal,
        tax,
        shipping: SHIPPING_FEE,
        total,
      });

      clearCart();
      setCurrentStep(4);
      addToast('Order placed successfully!', 'success');
    } catch (error) {
      console.error('Order error:', error);
      addToast('Failed to place order', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  if (cart.length === 0 && currentStep < 4) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center">
            <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-neutral-300" />
            <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
            <p className="text-neutral-600 dark:text-neutral-400 mb-6">
              Add some products to your cart before checking out
            </p>
            <Link href="/products">
              <Button size="lg">Continue Shopping</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl sm:text-4xl font-bold mb-8 text-neutral-900 dark:text-white text-center">
          Checkout
        </h1>

        {/* Progress Steps */}
        <div className="mb-10 sm:mb-14">
          <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-xl p-6 sm:p-8 max-w-4xl mx-auto border-2 border-neutral-100 dark:border-neutral-700">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isActive = currentStep === step.id;
                const isComplete = currentStep > step.id;

                return (
                  <div key={step.id} className="flex items-center flex-1">
                    <div className="flex flex-col items-center flex-1">
                      <div
                        className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center shadow-lg border-4 transition-all duration-300 ${
                          isActive
                            ? 'bg-gradient-to-br from-primary-500 to-primary-700 text-white border-primary-300 scale-110'
                            : isComplete
                            ? 'bg-gradient-to-br from-green-500 to-green-700 text-white border-green-300'
                            : 'bg-neutral-100 dark:bg-neutral-700 text-neutral-400 border-neutral-200 dark:border-neutral-600'
                        }`}
                      >
                        <Icon className="w-6 h-6 sm:w-8 sm:h-8" />
                      </div>
                      <span className={`text-xs sm:text-sm font-bold mt-3 text-center ${
                        isActive ? 'text-primary-600' : isComplete ? 'text-green-600' : 'text-neutral-500'
                      }`}>
                        {step.name}
                      </span>
                    </div>
                    {index < steps.length - 1 && (
                      <div className={`h-2 flex-1 mx-3 rounded-full transition-all duration-500 ${
                        isComplete ? 'bg-gradient-to-r from-green-500 to-green-600' : 'bg-neutral-200 dark:bg-neutral-700'
                      }`}></div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Card className="shadow-2xl border-2 border-neutral-100 dark:border-neutral-700">
              <CardContent className="p-8 sm:p-10">
                {/* Step 1: Shipping Information */}
                {currentStep === 1 && (
                  <div>
                    <div className="flex items-center gap-3 mb-8 pb-6 border-b-2 border-neutral-200 dark:border-neutral-700">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-white" />
                      </div>
                      <h2 className="text-3xl font-bold text-neutral-900 dark:text-white">Shipping Information</h2>
                    </div>
                    <form onSubmit={handleShippingSubmit} className="space-y-6">
                      <Input
                        label="Full Name"
                        required
                        value={shippingData.fullName}
                        onChange={(e) => setShippingData({ ...shippingData, fullName: e.target.value })}
                        placeholder="John Doe"
                      />
                      <Input
                        label="Phone Number"
                        type="tel"
                        required
                        value={shippingData.phone}
                        onChange={(e) => setShippingData({ ...shippingData, phone: e.target.value })}
                        placeholder="+1 (555) 123-4567"
                      />
                      <Input
                        label="Address Line 1"
                        required
                        value={shippingData.addressLine1}
                        onChange={(e) => setShippingData({ ...shippingData, addressLine1: e.target.value })}
                        placeholder="123 Main Street"
                      />
                      <Input
                        label="Address Line 2 (Optional)"
                        value={shippingData.addressLine2}
                        onChange={(e) => setShippingData({ ...shippingData, addressLine2: e.target.value })}
                        placeholder="Apartment, suite, etc."
                      />
                      <div className="grid sm:grid-cols-2 gap-4">
                        <Input
                          label="City"
                          required
                          value={shippingData.city}
                          onChange={(e) => setShippingData({ ...shippingData, city: e.target.value })}
                          placeholder="New York"
                        />
                        <Input
                          label="State"
                          required
                          value={shippingData.state}
                          onChange={(e) => setShippingData({ ...shippingData, state: e.target.value })}
                          placeholder="NY"
                        />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <Input
                          label="ZIP Code"
                          required
                          value={shippingData.zipCode}
                          onChange={(e) => setShippingData({ ...shippingData, zipCode: e.target.value })}
                          placeholder="10001"
                        />
                        <Input
                          label="Country"
                          required
                          value={shippingData.country}
                          onChange={(e) => setShippingData({ ...shippingData, country: e.target.value })}
                          placeholder="United States"
                        />
                      </div>
                      <div className="flex justify-end pt-8 mt-8 border-t-2 border-neutral-200 dark:border-neutral-700">
                        <Button type="submit" size="lg" className="px-10 py-4 text-lg font-bold shadow-xl">
                          Continue to Payment
                          <ChevronRight className="w-5 h-5 ml-2" />
                        </Button>
                      </div>
                    </form>
                  </div>
                )}

                {/* Step 2: Payment Information */}
                {currentStep === 2 && (
                  <div>
                    <div className="flex items-center gap-3 mb-8 pb-6 border-b-2 border-neutral-200 dark:border-neutral-700">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-700 rounded-xl flex items-center justify-center">
                        <CreditCard className="w-6 h-6 text-white" />
                      </div>
                      <h2 className="text-3xl font-bold text-neutral-900 dark:text-white">Payment Method</h2>
                    </div>
                    <form onSubmit={handlePaymentSubmit} className="space-y-6">
                      {/* Payment Method Selection */}
                      <div className="space-y-4">
                        <label className={`flex items-center p-6 border-3 rounded-2xl cursor-pointer transition-all duration-300 hover:shadow-xl ${
                          paymentMethod === 'credit-card' 
                            ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20 shadow-lg' 
                            : 'border-neutral-300 dark:border-neutral-700 hover:border-primary-400'
                        }`}>
                          <input
                            type="radio"
                            name="payment"
                            value="credit-card"
                            checked={paymentMethod === 'credit-card'}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            className="w-5 h-5 text-primary-600"
                          />
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center ml-4 mr-3">
                            <CreditCard className="w-6 h-6 text-white" />
                          </div>
                          <span className="font-bold text-lg">Credit/Debit Card</span>
                        </label>
                        <label className={`flex items-center p-6 border-3 rounded-2xl cursor-pointer transition-all duration-300 hover:shadow-xl ${
                          paymentMethod === 'paypal' 
                            ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20 shadow-lg' 
                            : 'border-neutral-300 dark:border-neutral-700 hover:border-primary-400'
                        }`}>
                          <input
                            type="radio"
                            name="payment"
                            value="paypal"
                            checked={paymentMethod === 'paypal'}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            className="w-5 h-5 text-primary-600"
                          />
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center ml-4 mr-3">
                            <span className="font-bold text-white text-xl">P</span>
                          </div>
                          <span className="font-bold text-lg">PayPal</span>
                        </label>
                      </div>

                      {/* Credit Card Form */}
                      {paymentMethod === 'credit-card' && (
                        <div className="space-y-4 pt-4">
                          <Input
                            label="Card Number"
                            required
                            value={paymentData.cardNumber}
                            onChange={(e) => setPaymentData({ ...paymentData, cardNumber: e.target.value })}
                            placeholder="1234 5678 9012 3456"
                          />
                          <Input
                            label="Cardholder Name"
                            required
                            value={paymentData.cardName}
                            onChange={(e) => setPaymentData({ ...paymentData, cardName: e.target.value })}
                            placeholder="John Doe"
                          />
                          <div className="grid sm:grid-cols-2 gap-4">
                            <Input
                              label="Expiry Date"
                              required
                              value={paymentData.expiryDate}
                              onChange={(e) => setPaymentData({ ...paymentData, expiryDate: e.target.value })}
                              placeholder="MM/YY"
                            />
                            <Input
                              label="CVV"
                              required
                              value={paymentData.cvv}
                              onChange={(e) => setPaymentData({ ...paymentData, cvv: e.target.value })}
                              placeholder="123"
                            />
                          </div>
                        </div>
                      )}

                      <div className="flex justify-between pt-8 mt-8 border-t-2 border-neutral-200 dark:border-neutral-700">
                        <Button
                          type="button"
                          variant="outline"
                          size="lg"
                          onClick={() => setCurrentStep(1)}
                          className="px-8 py-4 text-lg font-bold shadow-lg"
                        >
                          <ChevronLeft className="w-5 h-5 mr-2" />
                          Back
                        </Button>
                        <Button type="submit" size="lg" className="px-10 py-4 text-lg font-bold shadow-xl">
                          Continue to Review
                          <ChevronRight className="w-5 h-5 ml-2" />
                        </Button>
                      </div>
                    </form>
                  </div>
                )}

                {/* Step 3: Order Review */}
                {currentStep === 3 && (
                  <div>
                    <div className="flex items-center gap-3 mb-8 pb-6 border-b-2 border-neutral-200 dark:border-neutral-700">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl flex items-center justify-center">
                        <Package className="w-6 h-6 text-white" />
                      </div>
                      <h2 className="text-3xl font-bold text-neutral-900 dark:text-white">Review Your Order</h2>
                    </div>
                    
                    {/* Shipping Info */}
                    <div className="mb-6 p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl border-2 border-blue-200 dark:border-blue-800 shadow-lg">
                      <h3 className="font-bold mb-2 flex items-center">
                        <MapPin className="w-5 h-5 mr-2" />
                        Shipping Address
                      </h3>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        {shippingData.fullName}<br />
                        {shippingData.addressLine1}<br />
                        {shippingData.addressLine2 && <>{shippingData.addressLine2}<br /></>}
                        {shippingData.city}, {shippingData.state} {shippingData.zipCode}<br />
                        {shippingData.country}<br />
                        {shippingData.phone}
                      </p>
                      <button
                        onClick={() => setCurrentStep(1)}
                        className="text-primary-600 text-sm mt-2 hover:underline"
                      >
                        Edit
                      </button>
                    </div>

                    {/* Payment Info */}
                    <div className="mb-6 p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl border-2 border-green-200 dark:border-green-800 shadow-lg">
                      <h3 className="font-bold mb-2 flex items-center">
                        <CreditCard className="w-5 h-5 mr-2" />
                        Payment Method
                      </h3>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        {paymentMethod === 'credit-card' ? 'Credit/Debit Card' : 'PayPal'}
                      </p>
                      <button
                        onClick={() => setCurrentStep(2)}
                        className="text-primary-600 text-sm mt-2 hover:underline"
                      >
                        Edit
                      </button>
                    </div>

                    {/* Order Items */}
                    <div className="space-y-4 mb-6">
                      <h3 className="text-xl font-bold mb-4">Order Items</h3>
                      {cart.map((item) => (
                        <div key={item.id} className="flex items-center gap-4 p-5 bg-white dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                          <div className="w-16 h-16 bg-neutral-200 dark:bg-neutral-700 rounded-lg flex items-center justify-center flex-shrink-0">
                            <span className="text-sm font-bold text-neutral-400">{item.name.substring(0, 2)}</span>
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium">{item.name}</h4>
                            <p className="text-sm text-neutral-600 dark:text-neutral-400">
                              Qty: {item.quantity}
                            </p>
                          </div>
                          <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-between pt-8 mt-8 border-t-2 border-neutral-200 dark:border-neutral-700">
                      <Button
                        type="button"
                        variant="outline"
                        size="lg"
                        onClick={() => setCurrentStep(2)}
                        className="px-8 py-4 text-lg font-bold shadow-lg"
                      >
                        <ChevronLeft className="w-5 h-5 mr-2" />
                        Back
                      </Button>
                      <Button
                        size="lg"
                        onClick={handlePlaceOrder}
                        disabled={isProcessing}
                        className="px-12 py-4 text-lg font-bold shadow-2xl bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                      >
                        {isProcessing ? 'Processing...' : '🎉 Place Order'}
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 4: Confirmation */}
                {currentStep === 4 && (
                  <div className="text-center py-8">
                    <CheckCircle className="w-20 h-20 text-green-600 mx-auto mb-6" />
                    <h2 className="text-3xl font-bold mb-4">Order Placed Successfully!</h2>
                    <p className="text-neutral-600 dark:text-neutral-400 mb-8">
                      Thank you for your purchase. Your order has been confirmed and will be shipped soon.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <Link href="/orders">
                        <Button size="lg">View Orders</Button>
                      </Link>
                      <Link href="/products">
                        <Button size="lg" variant="outline">Continue Shopping</Button>
                      </Link>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Order Summary Sidebar */}
          {currentStep < 4 && (
            <div className="lg:col-span-1">
              <Card className="shadow-2xl sticky top-4 border-2 border-neutral-100 dark:border-neutral-700">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-6 pb-4 border-b-2 border-neutral-200 dark:border-neutral-700">Order Summary</h3>
                  <div className="space-y-3 mb-4">
                    {cart.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-neutral-600 dark:text-neutral-400">
                          {item.name} x{item.quantity}
                        </span>
                        <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-neutral-200 dark:border-neutral-700 pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Subtotal</span>
                      <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Tax (8%)</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Shipping</span>
                      <span>{SHIPPING_FEE === 0 ? 'FREE' : `$${SHIPPING_FEE.toFixed(2)}`}</span>
                    </div>
                    {SHIPPING_FEE === 0 && (
                      <p className="text-xs text-green-600">🎉 Free shipping on orders over $50!</p>
                    )}
                    <div className="flex justify-between text-lg font-bold pt-2 border-t border-neutral-200 dark:border-neutral-700">
                      <span>Total</span>
                      <span className="text-primary-600">${total.toFixed(2)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
