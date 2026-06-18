'use client';

import { Search, Heart, ShoppingCart, User, Menu } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { useStore } from '@/context/StoreContext';

interface HeaderProps {
  onMobileMenuToggle?: () => void;
}

export function Header({ onMobileMenuToggle }: HeaderProps) {
  const { cartCount } = useStore();

  return (
    <header className="sticky top-0 bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="text-xl sm:text-2xl lg:text-3xl font-bold text-neutral-900 dark:text-white">
            SD<span className="text-primary-600">Store</span>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <Link href="/products" className="text-neutral-700 dark:text-neutral-300 hover:text-primary-600 font-medium transition-colors">
              Shop All
            </Link>
            <Link href="/categories" className="text-neutral-700 dark:text-neutral-300 hover:text-primary-600 font-medium transition-colors">
              Categories
            </Link>
            <Link href="/products" className="text-neutral-700 dark:text-neutral-300 hover:text-primary-600 font-medium transition-colors">
              Deals
            </Link>
            <Link href="/about" className="text-neutral-700 dark:text-neutral-300 hover:text-primary-600 font-medium transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-neutral-700 dark:text-neutral-300 hover:text-primary-600 font-medium transition-colors">
              Contact
            </Link>
          </nav>

          {/* Search Bar (Desktop) */}
          <div className="hidden md:flex flex-1 max-w-xl mx-4 lg:mx-8">
            <Link href="/search" className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
              <input
                type="search"
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2 sm:py-2.5 text-sm sm:text-base border border-neutral-300 dark:border-neutral-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-neutral-800"
              />
            </Link>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            <Link href="/wishlist" className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors" title="Wishlist">
              <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-neutral-700 dark:text-neutral-300" />
            </Link>
            <Link href="/cart" className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors relative" title="Cart">
              <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6 text-neutral-700 dark:text-neutral-300" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary-600 text-white text-xs rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center font-semibold">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link href="/signin">
              <Button size="sm" className="hidden sm:flex">
                <User className="w-4 h-4 mr-2" />
                Sign In
              </Button>
            </Link>
            {onMobileMenuToggle && (
              <button 
                onClick={onMobileMenuToggle}
                className="lg:hidden p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg"
                title="Menu"
              >
                <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
