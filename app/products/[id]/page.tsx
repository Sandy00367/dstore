'use client';

import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Search, Heart, ShoppingCart, User, Star, Minus, Plus, TruckIcon, RotateCcw, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useState, use, useEffect } from "react";
import { getProductById, getRelatedProducts } from "@/lib/api/products";
import type { Product } from "@/lib/api/products";
import { useStore } from "@/context/StoreContext";
import { ProductReviews } from "@/components/product/ProductReviews";
import { ProductQA } from "@/components/product/ProductQA";
import { SocialShare } from "@/components/product/SocialShare";
import { Loader } from "@/components/ui/Loader";

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { addToCart, addToWishlist, isInWishlist, cartCount } = useStore();

  useEffect(() => {
    async function loadProduct() {
      setIsLoading(true);
      const productData = await getProductById(Number(id));
      const related = getRelatedProducts(Number(id), 4);
      setProduct(productData);
      setRelatedProducts(related);
      setIsLoading(false);
    }
    loadProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
    }
  };

  const handleAddToWishlist = () => {
    if (product) {
      addToWishlist(product);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900 flex items-center justify-center">
        <Loader size="lg" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
          <Link href="/products">
            <Button>Back to Products</Button>
          </Link>
        </div>
      </div>
    );
  }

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
              <Link href="/wishlist" className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors">
                <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-neutral-700 dark:text-neutral-300" />
              </Link>
              <Link href="/cart" className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors relative">
                <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6 text-neutral-700 dark:text-neutral-300" />
                <span className="absolute -top-1 -right-1 bg-primary-600 text-white text-xs rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center font-semibold">{cartCount}</span>
              </Link>
              <Link href="/signin">
                <Button size="sm" className="hidden sm:flex">
                  <User className="w-4 h-4 mr-2" />
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-4 sm:py-6 lg:py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs sm:text-sm mb-4 sm:mb-6 lg:mb-8">
          <Link href="/" className="text-neutral-600 hover:text-primary-600">Home</Link>
          <span className="text-neutral-400">/</span>
          <Link href="/products" className="text-neutral-600 hover:text-primary-600">Products</Link>
          <span className="text-neutral-400">/</span>
          <span className="text-neutral-900 dark:text-white font-medium truncate">{product.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 mb-8 sm:mb-12 lg:mb-16">
          {/* Product Images */}
          <div>
            <div className="aspect-square bg-neutral-100 dark:bg-neutral-700 rounded-xl sm:rounded-2xl mb-3 sm:mb-4 overflow-hidden">
              <img 
                src={product.image || product.images[selectedImage]} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-2 sm:gap-4">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`aspect-square bg-neutral-100 dark:bg-neutral-700 rounded-md sm:rounded-lg overflow-hidden ${selectedImage === i ? 'ring-2 ring-blue-600' : ''}`}
                >
                  <img 
                    src={img} 
                    alt={`${product.name} view ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className={`inline-block px-3 py-1 ${product.inStock ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'} rounded-full text-xs sm:text-sm font-semibold mb-3 sm:mb-4`}>
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </div>
            {product.badge && (
              <div className={`inline-block px-3 py-1 ml-2 ${product.badgeColor || 'bg-blue-600'} text-white rounded-full text-xs sm:text-sm font-semibold mb-3 sm:mb-4`}>
                {product.badge}
              </div>
            )}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 text-neutral-900 dark:text-white">
              {product.name}
            </h1>
            
            {/* Rating */}
            <div className="flex items-center gap-2 mb-4 sm:mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 sm:w-5 sm:h-5 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-neutral-300'}`} />
                ))}
              </div>
              <span className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                {product.rating.toFixed(1)} ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex flex-wrap items-baseline gap-3 sm:gap-4 mb-4 sm:mb-6">
              <span className="text-3xl sm:text-4xl font-bold text-primary-600">${product.price.toFixed(2)}</span>
              {product.oldPrice && (
                <>
                  <span className="text-xl sm:text-2xl text-neutral-400 line-through">${product.oldPrice.toFixed(2)}</span>
                  <span className="px-3 py-1 bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400 rounded-full text-xs sm:text-sm font-semibold">
                    {Math.round((1 - product.price / product.oldPrice) * 100)}% OFF
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 mb-4 sm:mb-6 leading-relaxed">
              {product.description}
            </p>

            {/* Quantity */}
            <div className="mb-4 sm:mb-6">
              <label className="block text-sm font-semibold mb-2">Quantity</label>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
                <div className="flex items-center border border-neutral-300 dark:border-neutral-700 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 sm:p-3 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 sm:px-6 font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 sm:p-3 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <span className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                  Only <span className="font-semibold text-orange-600">{product.stock} items</span> left in stock
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 sm:gap-4 mb-6 sm:mb-8">
              <Button size="lg" className="flex-1" onClick={handleAddToCart} disabled={!product.inStock}>
                <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                {product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="px-4 sm:px-6"
                onClick={handleAddToWishlist}
              >
                <Heart className={`w-4 h-4 sm:w-5 sm:h-5 ${isInWishlist(product.id) ? 'fill-red-500 text-red-500' : ''}`} />
              </Button>
              <SocialShare productName={product.name} />
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              <div className="flex items-center gap-2 p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg sm:p-0 sm:bg-transparent sm:dark:bg-transparent">
                <TruckIcon className="w-5 h-5 text-primary-600 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold">Free Shipping</p>
                  <p className="text-xs text-neutral-500">On orders $50+</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg sm:p-0 sm:bg-transparent sm:dark:bg-transparent">
                <RotateCcw className="w-5 h-5 text-green-600 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold">Easy Returns</p>
                  <p className="text-xs text-neutral-500">30 days</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg sm:p-0 sm:bg-transparent sm:dark:bg-transparent">
                <ShieldCheck className="w-5 h-5 text-blue-600 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold">Secure</p>
                  <p className="text-xs text-neutral-500">Payment</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features & Specifications */}
        {product.features && product.features.length > 0 && (
          <div className="mb-8 sm:mb-12 lg:mb-16">
            <div className="bg-white dark:bg-neutral-800 rounded-2xl p-6 sm:p-8 shadow-xl">
              <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-neutral-900 dark:text-white">
                Key Features
              </h2>
              <ul className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <span className="text-neutral-700 dark:text-neutral-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {product.specifications && Object.keys(product.specifications).length > 0 && (
          <div className="mb-8 sm:mb-12 lg:mb-16">
            <div className="bg-white dark:bg-neutral-800 rounded-2xl p-6 sm:p-8 shadow-xl">
              <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-neutral-900 dark:text-white">
                Specifications
              </h2>
              <dl className="grid sm:grid-cols-2 gap-4">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 border-b border-neutral-200 dark:border-neutral-700 pb-3">
                    <dt className="font-semibold text-neutral-900 dark:text-white sm:w-1/3">{key}:</dt>
                    <dd className="text-neutral-600 dark:text-neutral-400">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        )}

        {/* Product Reviews */}
        <div className="mb-8 sm:mb-12 lg:mb-16">
          <ProductReviews productId={product.id} />
        </div>

        {/* Product Q&A */}
        <div className="mb-8 sm:mb-12 lg:mb-16">
          <ProductQA productId={product.id} />
        </div>

        {/* Related Products */}
        <div>
          <h3 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 lg:mb-8">You May Also Like</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((relatedProduct) => (
              <Card key={relatedProduct.id} className="hover:shadow-lg transition-shadow border border-neutral-200 dark:border-neutral-800">
                <CardContent className="p-0">
                  <Link href={`/products/${relatedProduct.id}`}>
                    <div className="aspect-square bg-neutral-100 dark:bg-neutral-700 rounded-t-lg overflow-hidden">
                      <img 
                        src={relatedProduct.image} 
                        alt={relatedProduct.name}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  </Link>
                  <div className="p-3 sm:p-4">
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} className={`w-3 h-3 sm:w-4 sm:h-4 ${idx < Math.floor(relatedProduct.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-neutral-300'}`} />
                      ))}
                    </div>
                    <Link href={`/products/${relatedProduct.id}`}>
                      <h4 className="font-medium text-sm sm:text-base text-neutral-900 dark:text-white mb-2 sm:mb-3 hover:text-primary-600 line-clamp-2">
                        {relatedProduct.name}
                      </h4>
                    </Link>
                    <div className="flex items-baseline gap-2 mb-3 sm:mb-4">
                      <p className="text-xl sm:text-2xl font-bold text-primary-600">
                        ${relatedProduct.price.toFixed(2)}
                      </p>
                      {relatedProduct.oldPrice && (
                        <p className="text-sm text-neutral-400 line-through">
                          ${relatedProduct.oldPrice.toFixed(2)}
                        </p>
                      )}
                    </div>
                    <Button 
                      fullWidth 
                      size="sm" 
                      className="text-xs sm:text-sm"
                      onClick={() => addToCart(relatedProduct, 1)}
                    >
                      Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
