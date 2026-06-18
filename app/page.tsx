'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { 
  Search, Heart, ShoppingCart, User, Menu, Star, TruckIcon, ShieldCheck, 
  RotateCcw, ChevronRight, MapPin, Phone, Mail, Package, CreditCard, 
  Headphones, Award, Globe, MessageCircle, Camera, Video
} from "lucide-react";
import Link from "next/link";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { RecentlyViewed } from "@/components/product/RecentlyViewed";
import { useStore } from "@/context/StoreContext";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartCount } = useStore();
  
  const featuredProducts = [
    { 
      id: 1, 
      name: 'Premium Wireless Headphones', 
      price: 149.99, 
      oldPrice: 199.99, 
      rating: 4.8, 
      reviews: 234, 
      badge: 'Best Seller', 
      badgeColor: 'bg-blue-600',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop'
    },
    { 
      id: 2, 
      name: 'Smart Fitness Watch Pro', 
      price: 299.99, 
      oldPrice: 399.99, 
      rating: 4.9, 
      reviews: 567, 
      badge: 'Hot', 
      badgeColor: 'bg-red-600',
      image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&h=500&fit=crop'
    },
    { 
      id: 3, 
      name: 'Designer Leather Backpack', 
      price: 89.99, 
      oldPrice: 129.99, 
      rating: 4.7, 
      reviews: 189, 
      badge: 'New', 
      badgeColor: 'bg-green-600',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop'
    },
    { 
      id: 4, 
      name: 'Ultra HD Action Camera 4K', 
      price: 249.99, 
      oldPrice: 349.99, 
      rating: 4.9, 
      reviews: 423, 
      badge: 'Sale', 
      badgeColor: 'bg-orange-600',
      image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&h=500&fit=crop'
    },
  ];

  const categories = [
    { 
      name: 'Electronics', 
      count: '2,547 items', 
      color: 'from-blue-500 to-cyan-500',
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=400&fit=crop'
    },
    { 
      name: 'Fashion', 
      count: '3,891 items', 
      color: 'from-pink-500 to-rose-500',
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=400&fit=crop'
    },
    { 
      name: 'Home', 
      count: '1,234 items', 
      color: 'from-green-500 to-emerald-500',
      image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400&h=400&fit=crop'
    },
    { 
      name: 'Sports', 
      count: '987 items', 
      color: 'from-orange-500 to-amber-500',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=400&fit=crop'
    },
  ];

  const testimonials = [
    { name: 'Sarah Johnson', rating: 5, comment: 'Amazing quality and fast shipping! Will definitely order again.', verified: true },
    { name: 'Michael Chen', rating: 5, comment: 'Best online shopping experience. Great customer service.', verified: true },
    { name: 'Emily Davis', rating: 5, comment: 'High quality products at affordable prices. Highly recommend!', verified: true },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900">
      
      {/* Main Navigation - FIXED VERSION */}
      <header className="sticky top-0 bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <Link href="/" className="text-xl sm:text-2xl lg:text-3xl font-bold text-neutral-900 dark:text-white">
              SD<span className="text-blue-600">Store</span>
            </Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6">
              <Link href="/products" className="text-neutral-700 dark:text-neutral-300 hover:text-blue-600 font-medium transition-colors">
                Shop All
              </Link>
              <Link href="/categories" className="text-neutral-700 dark:text-neutral-300 hover:text-blue-600 font-medium transition-colors">
                Categories
              </Link>
              <Link href="/products" className="text-neutral-700 dark:text-neutral-300 hover:text-blue-600 font-medium transition-colors">
                Deals
              </Link>
              <Link href="/about" className="text-neutral-700 dark:text-neutral-300 hover:text-blue-600 font-medium transition-colors">
                About
              </Link>
            </nav>

            {/* Search Bar (Desktop) */}
            <div className="hidden md:flex flex-1 max-w-xl mx-4 lg:mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  type="search"
                  placeholder="Search products..."
                  aria-label="Search products"
                  className="w-full pl-10 pr-4 py-2 sm:py-2.5 text-sm sm:text-base border border-neutral-300 dark:border-neutral-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-neutral-800 text-neutral-800 dark:text-neutral-100"
                />
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              <Link href="/wishlist" className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors">
                <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-neutral-700 dark:text-neutral-300" />
              </Link>
              <Link href="/cart" className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors relative">
                <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6 text-neutral-700 dark:text-neutral-300" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">
                    {cartCount}
                  </span>
                )}
              </Link>
              <Link href="/signin" className="hidden sm:block">
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                  <User className="w-4 h-4 mr-2" />
                  Sign In
                </Button>
              </Link>
              <button 
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6 text-neutral-900 dark:text-white" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      {/* Hero Section - CLEAN & PROFESSIONAL */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-16 sm:py-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Discover Amazing Products
            </h1>
            <p className="text-xl sm:text-2xl text-blue-100 mb-8 leading-relaxed">
              Shop the latest trends with free shipping on orders over $50
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/products">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 font-semibold text-lg px-8 py-4">
                  Shop Now
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/categories">
                <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 font-semibold text-lg px-8 py-4">
                  Browse Categories
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories - CLEAN DESIGN */}
      <section className="py-16 bg-white dark:bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-neutral-900 dark:text-white">
              Shop by Category
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Browse through our diverse collection of premium products
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link key={category.name} href="/categories">
                <Card className="group hover:shadow-lg transition-all duration-300 border border-neutral-200 dark:border-neutral-700 overflow-hidden card-elev">
                  <CardContent className="p-6">
                    <div className="h-40 bg-neutral-100 dark:bg-neutral-800 rounded-lg mb-4 overflow-hidden">
                      <img 
                        src={category.image} 
                        alt={category.name}
                        className="responsive-img group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <h3 className="font-bold text-lg mb-2 text-neutral-900 dark:text-white">
                      {category.name}
                    </h3>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-3">
                      {category.count}
                    </p>
                    <span className="text-blue-600 text-sm font-medium group-hover:underline">
                      Shop Now →
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>


      {/* Featured Products - CLEAN & PROFESSIONAL */}
      <section className="py-16 bg-neutral-50 dark:bg-neutral-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-2 text-neutral-900 dark:text-white">
                Featured Products
              </h2>
              <p className="text-lg text-neutral-600 dark:text-neutral-400">
                Handpicked bestsellers just for you
              </p>
            </div>
            <Link href="/products" className="hidden md:block">
              <Button variant="outline" size="lg">
                View All
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="group hover:shadow-xl transition-all duration-300 border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900">
                <CardContent className="p-0">
                  <Link href={`/products/${product.id}`}>
                    <div className="relative overflow-hidden">
                      <div className="aspect-square bg-neutral-100 dark:bg-neutral-800">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="responsive-img group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      {product.badge && (
                        <div className={`absolute top-3 left-3 ${product.badgeColor} text-white text-xs font-semibold px-3 py-1 rounded-full`}>
                          {product.badge}
                        </div>
                      )}
                      <button 
                        onClick={(e) => { e.preventDefault(); }}
                        className="absolute top-3 right-3 p-2 bg-white dark:bg-neutral-800 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110"
                        aria-label="Add to wishlist"
                      >
                        <Heart className="w-5 h-5 text-neutral-600" />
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
                      <span className="text-sm text-neutral-500 ml-1">
                        ({product.reviews})
                      </span>
                    </div>
                    <Link href={`/products/${product.id}`}>
                      <h3 className="font-semibold text-base mb-3 text-neutral-900 dark:text-white hover:text-blue-600 transition-colors line-clamp-2">
                        {product.name}
                      </h3>
                    </Link>
                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="text-2xl font-bold text-neutral-900 dark:text-white">
                        ${product.price}
                      </span>
                      {product.oldPrice && (
                        <>
                          <span className="text-sm text-neutral-400 line-through">
                            ${product.oldPrice}
                          </span>
                          <span className="text-xs font-semibold text-red-600 bg-red-50 dark:bg-red-900/20 px-2 py-0.5 rounded">
                            {Math.round((1 - product.price/product.oldPrice) * 100)}% OFF
                          </span>
                        </>
                      )}
                    </div>
                    <Button fullWidth className="bg-blue-600 hover:bg-blue-700">
                      Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link href="/products">
              <Button size="lg">
                View All Products
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features - CLEAN DESIGN */}
      <section className="py-16 bg-white dark:bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: TruckIcon, title: 'Free Shipping', desc: 'On orders over $50' },
              { icon: ShieldCheck, title: 'Secure Payment', desc: '100% protected' },
              { icon: RotateCcw, title: 'Easy Returns', desc: '30-day policy' },
              { icon: Headphones, title: '24/7 Support', desc: 'Always available' },
            ].map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="text-center">
                  <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-neutral-900 dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-400">
                    {feature.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials - CLEAN VERSION */}
      <section className="py-16 bg-neutral-50 dark:bg-neutral-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-neutral-900 dark:text-white">
              What Our Customers Say
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400">
              Trusted by thousands of happy customers
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <Card key={i} className="border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-neutral-700 dark:text-neutral-300 mb-4 leading-relaxed">
                    "{testimonial.comment}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-neutral-900 dark:text-white">
                        {testimonial.name}
                      </div>
                      {testimonial.verified && (
                        <div className="text-sm text-green-600 flex items-center gap-1">
                          <ShieldCheck className="w-4 h-4" />
                          Verified Buyer
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recently Viewed */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-neutral-50 to-white dark:from-neutral-800 dark:to-neutral-900">
        <div className="max-w-7xl mx-auto px-4">
          <RecentlyViewed />
        </div>
      </section>

      {/* Newsletter - SIMPLE & CLEAN */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Get exclusive deals and new arrivals delivered to your inbox
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-lg text-neutral-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-8">
              Subscribe
            </Button>
          </div>
          <p className="text-sm text-blue-100 mt-4">
            Join 50,000+ subscribers. Unsubscribe anytime.
          </p>
        </div>
      </section>


      {/* Footer */}
      <footer className="bg-neutral-900 text-white border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12 lg:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8 mb-8 sm:mb-12">
            {/* Brand */}
            <div className="sm:col-span-2">
              <h3 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
                SD<span className="text-primary-400">Store</span>
              </h3>
              <p className="text-neutral-400 text-sm sm:text-base mb-4 sm:mb-6 leading-relaxed">
                Your trusted destination for quality products at great prices. 
                Shop with confidence and enjoy fast shipping.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-2 sm:space-y-3">
                <div className="flex items-center gap-2 sm:gap-3 text-neutral-300 text-sm sm:text-base">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-primary-400 flex-shrink-0" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 text-neutral-300 text-sm sm:text-base">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-primary-400 flex-shrink-0" />
                  <span className="break-all">support@sdstore.com</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 text-neutral-300 text-sm sm:text-base">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-primary-400 flex-shrink-0" />
                  <span>123 Store St, City, State 12345</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold text-base sm:text-lg mb-3 sm:mb-4">Shop</h4>
              <ul className="space-y-2 sm:space-y-3">
                <li><Link href="/products" className="text-sm sm:text-base text-neutral-400 hover:text-white transition-colors">All Products</Link></li>
                <li><Link href="/categories" className="text-sm sm:text-base text-neutral-400 hover:text-white transition-colors">Categories</Link></li>
                <li><Link href="/products" className="text-sm sm:text-base text-neutral-400 hover:text-white transition-colors">Deals</Link></li>
                <li><Link href="/products" className="text-sm sm:text-base text-neutral-400 hover:text-white transition-colors">New Arrivals</Link></li>
              </ul>
            </div>

            {/* Customer Service */}
            <div>
              <h4 className="font-bold text-base sm:text-lg mb-3 sm:mb-4">Support</h4>
              <ul className="space-y-2 sm:space-y-3">
                <li><Link href="/contact" className="text-sm sm:text-base text-neutral-400 hover:text-white transition-colors">Contact Us</Link></li>
                <li><Link href="/faq" className="text-sm sm:text-base text-neutral-400 hover:text-white transition-colors">FAQs</Link></li>
                <li><Link href="/track" className="text-sm sm:text-base text-neutral-400 hover:text-white transition-colors">Track Order</Link></li>
                <li><Link href="/orders" className="text-sm sm:text-base text-neutral-400 hover:text-white transition-colors">My Orders</Link></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-bold text-base sm:text-lg mb-3 sm:mb-4">Company</h4>
              <ul className="space-y-2 sm:space-y-3">
                <li><Link href="/about" className="text-sm sm:text-base text-neutral-400 hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="/privacy" className="text-sm sm:text-base text-neutral-400 hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="text-sm sm:text-base text-neutral-400 hover:text-white transition-colors">Terms of Service</Link></li>
                <li><Link href="/contact" className="text-sm sm:text-base text-neutral-400 hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>
          </div>

          {/* Social & Payment */}
          <div className="border-t border-neutral-800 pt-6 sm:pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6">
              {/* Social Links */}
              <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
                <span className="text-neutral-400 text-sm sm:text-base">Follow us:</span>
                <div className="flex gap-3">
                  <a href="#" className="w-9 h-9 sm:w-10 sm:h-10 bg-neutral-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors">
                    <Globe className="w-4 h-4 sm:w-5 sm:h-5" />
                  </a>
                  <a href="#" className="w-9 h-9 sm:w-10 sm:h-10 bg-neutral-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors">
                    <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                  </a>
                  <a href="#" className="w-9 h-9 sm:w-10 sm:h-10 bg-neutral-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors">
                    <Camera className="w-4 h-4 sm:w-5 sm:h-5" />
                  </a>
                  <a href="#" className="w-9 h-9 sm:w-10 sm:h-10 bg-neutral-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors">
                    <Video className="w-4 h-4 sm:w-5 sm:h-5" />
                  </a>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
                <span className="text-neutral-400 text-sm sm:text-base whitespace-nowrap">We accept:</span>
                <div className="flex gap-2 sm:gap-3">
                  <div className="w-10 h-7 sm:w-12 sm:h-8 bg-neutral-800 rounded flex items-center justify-center">
                    <CreditCard className="w-5 h-5 sm:w-6 sm:h-6 text-neutral-400" />
                  </div>
                  <div className="w-10 h-7 sm:w-12 sm:h-8 bg-neutral-800 rounded flex items-center justify-center">
                    <CreditCard className="w-5 h-5 sm:w-6 sm:h-6 text-neutral-400" />
                  </div>
                  <div className="w-10 h-7 sm:w-12 sm:h-8 bg-neutral-800 rounded flex items-center justify-center">
                    <CreditCard className="w-5 h-5 sm:w-6 sm:h-6 text-neutral-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-neutral-800 text-center">
            <p className="text-neutral-400 text-xs sm:text-sm">
              © 2026 SDStore. All rights reserved. Built with care for awesome shoppers.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
