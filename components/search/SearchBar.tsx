'use client';

import { Search, X, Loader2 } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { searchProducts, Product } from '@/lib/api/products';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export function SearchBar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Search products
  useEffect(() => {
    const searchDebounced = setTimeout(async () => {
      if (query.trim().length < 2) {
        setResults([]);
        setShowResults(false);
        return;
      }

      setIsLoading(true);
      try {
        const products = await searchProducts(query);
        setResults(products);
        setShowResults(true);
      } catch (error) {
        console.error('Search error:', error);
      } finally {
        setIsLoading(false);
      }
    }, 300);

    return () => clearTimeout(searchDebounced);
  }, [query]);

  // Close results when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleClear = () => {
    setQuery('');
    setResults([]);
    setShowResults(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
      setShowResults(false);
    }
  };

  return (
    <div ref={searchRef} className="relative w-full">
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-10 pr-20 py-2 sm:py-2.5 text-sm sm:text-base border border-neutral-300 dark:border-neutral-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-neutral-800"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
            {isLoading && <Loader2 className="w-4 h-4 animate-spin text-primary-600" />}
            {query && (
              <button
                type="button"
                onClick={handleClear}
                className="p-1 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded transition-colors"
              >
                <X className="w-4 h-4 text-neutral-500" />
              </button>
            )}
          </div>
        </div>
      </form>

      {/* Search Results Dropdown */}
      {showResults && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-neutral-800 rounded-lg shadow-2xl border border-neutral-200 dark:border-neutral-700 max-h-96 overflow-y-auto z-50">
          <div className="p-2">
            <div className="text-xs text-neutral-500 dark:text-neutral-400 px-3 py-2">
              {results.length} {results.length === 1 ? 'result' : 'results'} found
            </div>
            {results.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                onClick={() => setShowResults(false)}
                className="flex items-center gap-3 p-3 hover:bg-neutral-50 dark:hover:bg-neutral-700 rounded-lg transition-colors"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-neutral-700 dark:to-neutral-600 rounded flex-shrink-0"></div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-sm text-neutral-900 dark:text-white truncate">
                    {product.name}
                  </h4>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {product.category}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-sm text-primary-600 dark:text-primary-400">
                    ${product.price}
                  </p>
                  {product.oldPrice && (
                    <p className="text-xs text-neutral-400 line-through">
                      ${product.oldPrice}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
          <div className="border-t border-neutral-200 dark:border-neutral-700 p-3">
            <Link
              href={`/search?q=${encodeURIComponent(query)}`}
              onClick={() => setShowResults(false)}
              className="block text-center text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              View all results →
            </Link>
          </div>
        </div>
      )}

      {/* No Results */}
      {showResults && query.trim().length >= 2 && results.length === 0 && !isLoading && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-neutral-800 rounded-lg shadow-2xl border border-neutral-200 dark:border-neutral-700 p-6 text-center z-50">
          <Search className="w-12 h-12 mx-auto mb-2 text-neutral-300" />
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            No products found for "{query}"
          </p>
        </div>
      )}
    </div>
  );
}
