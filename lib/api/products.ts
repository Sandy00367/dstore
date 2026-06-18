// Mock Product Database
export interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  badge?: string;
  badgeColor?: string;
  category: string;
  description: string;
  inStock: boolean;
  stock: number;
  image?: string;
  images: string[];
  features?: string[];
  specifications?: Record<string, string>;
}

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Premium Wireless Headphones',
    price: 149.99,
    oldPrice: 199.99,
    rating: 4.8,
    reviews: 234,
    badge: 'Best Seller',
    badgeColor: 'bg-blue-600',
    category: 'Electronics',
    description: 'Experience crystal-clear audio with our premium wireless headphones. Featuring active noise cancellation, 30-hour battery life, and comfortable over-ear design.',
    inStock: true,
    stock: 45,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=800&h=800&fit=crop'
    ],
    features: [
      'Active Noise Cancellation',
      '30-hour battery life',
      'Bluetooth 5.0',
      'Comfortable over-ear design',
      'Built-in microphone'
    ],
    specifications: {
      'Brand': 'AudioPro',
      'Model': 'WH-1000XM5',
      'Color': 'Black',
      'Weight': '250g',
      'Connectivity': 'Bluetooth 5.0',
      'Battery': '30 hours'
    }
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
    category: 'Electronics',
    description: 'Track your fitness journey with advanced health monitoring, GPS tracking, and smart notifications. Water-resistant up to 50m.',
    inStock: true,
    stock: 32,
    images: [
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=800&h=800&fit=crop'
    ],
    features: [
      'Heart rate monitoring',
      'GPS tracking',
      'Water-resistant 50m',
      '7-day battery life',
      'Sleep tracking'
    ],
    specifications: {
      'Brand': 'FitTech',
      'Display': '1.4" AMOLED',
      'Battery': '7 days',
      'Water Resistance': '50m',
      'Sensors': 'Heart rate, GPS, Accelerometer'
    }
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
    category: 'Fashion',
    description: 'Premium leather backpack with laptop compartment, multiple pockets, and elegant design. Perfect for work or travel.',
    inStock: true,
    stock: 67,
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&h=800&fit=crop'
    ],
    features: [
      'Genuine leather',
      'Laptop compartment (15")',
      'Multiple pockets',
      'Adjustable straps',
      'Water-resistant'
    ],
    specifications: {
      'Material': 'Genuine Leather',
      'Dimensions': '45x30x15 cm',
      'Laptop Size': 'Up to 15"',
      'Weight': '1.2kg'
    }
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
    category: 'Electronics',
    description: 'Capture stunning 4K video with image stabilization, waterproof housing, and wide-angle lens. Perfect for adventure enthusiasts.',
    inStock: true,
    stock: 28,
    images: [
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1520453803296-c39eabe2dab4?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1606986628738-dc395b46ce79?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&h=800&fit=crop'
    ],
    features: [
      '4K video recording',
      'Image stabilization',
      'Waterproof up to 10m',
      'Wide-angle lens',
      'WiFi connectivity'
    ],
    specifications: {
      'Resolution': '4K @ 60fps',
      'Photo': '12MP',
      'Waterproof': '10m',
      'Battery': '2 hours recording',
      'Storage': 'microSD up to 256GB'
    }
  },
  {
    id: 5,
    name: 'Ergonomic Office Chair',
    price: 349.99,
    oldPrice: 449.99,
    rating: 4.6,
    reviews: 312,
    category: 'Home',
    description: 'Premium ergonomic chair with lumbar support, adjustable armrests, and breathable mesh. Designed for all-day comfort.',
    inStock: true,
    stock: 15,
    images: [
      'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&h=800&fit=crop'
    ],
    features: [
      'Lumbar support',
      'Adjustable height',
      'Breathable mesh',
      'Tilt mechanism',
      '5-year warranty'
    ],
    specifications: {
      'Material': 'Mesh + Steel frame',
      'Weight Capacity': '150kg',
      'Adjustment': 'Height, arms, tilt',
      'Warranty': '5 years'
    }
  },
  {
    id: 6,
    name: 'Portable Bluetooth Speaker',
    price: 79.99,
    oldPrice: 99.99,
    rating: 4.5,
    reviews: 445,
    category: 'Electronics',
    description: '360° sound with deep bass, waterproof design, and 20-hour battery life. Perfect for outdoor adventures.',
    inStock: true,
    stock: 89,
    images: ['https://via.placeholder.com/500'],
    features: [
      '360° sound',
      'Waterproof IPX7',
      '20-hour battery',
      'Wireless pairing',
      'Built-in mic'
    ],
    specifications: {
      'Output': '20W',
      'Battery': '20 hours',
      'Bluetooth': '5.0',
      'Waterproof': 'IPX7'
    }
  },
  {
    id: 7,
    name: 'Mechanical Gaming Keyboard',
    price: 129.99,
    oldPrice: 179.99,
    rating: 4.8,
    reviews: 678,
    badge: 'Popular',
    badgeColor: 'bg-purple-600',
    category: 'Electronics',
    description: 'RGB mechanical keyboard with programmable keys, durable switches, and anti-ghosting technology.',
    inStock: true,
    stock: 54,
    images: ['https://via.placeholder.com/500'],
    features: [
      'Mechanical switches',
      'RGB backlighting',
      'Programmable keys',
      'Anti-ghosting',
      'Wrist rest included'
    ],
    specifications: {
      'Switches': 'Cherry MX Red',
      'Backlighting': 'RGB',
      'Connection': 'USB-C',
      'Keys': '104'
    }
  },
  {
    id: 8,
    name: 'Yoga Mat Premium',
    price: 39.99,
    oldPrice: 59.99,
    rating: 4.7,
    reviews: 234,
    category: 'Sports',
    description: 'Non-slip yoga mat with extra cushioning, eco-friendly material, and carrying strap. Perfect for yoga and pilates.',
    inStock: true,
    stock: 156,
    images: ['https://via.placeholder.com/500'],
    features: [
      'Non-slip surface',
      'Extra cushioning',
      'Eco-friendly TPE',
      'Carrying strap',
      'Easy to clean'
    ],
    specifications: {
      'Material': 'TPE',
      'Thickness': '6mm',
      'Dimensions': '183x61 cm',
      'Weight': '900g'
    }
  },
  {
    id: 9,
    name: 'Stainless Steel Water Bottle',
    price: 24.99,
    oldPrice: 34.99,
    rating: 4.6,
    reviews: 567,
    category: 'Sports',
    description: 'Insulated stainless steel bottle keeps drinks cold for 24h or hot for 12h. Leak-proof design, BPA-free.',
    inStock: true,
    stock: 234,
    images: ['https://via.placeholder.com/500'],
    features: [
      'Double-wall insulation',
      'Keeps cold 24h',
      'Leak-proof',
      'BPA-free',
      'Dishwasher safe'
    ],
    specifications: {
      'Capacity': '750ml',
      'Material': 'Stainless Steel 18/8',
      'Insulation': 'Vacuum',
      'Mouth': 'Wide'
    }
  },
  {
    id: 10,
    name: 'Smart LED Light Bulb',
    price: 19.99,
    oldPrice: 29.99,
    rating: 4.4,
    reviews: 891,
    category: 'Home',
    description: 'WiFi-enabled smart bulb with 16 million colors, voice control compatible, and energy-efficient LED.',
    inStock: true,
    stock: 345,
    images: ['https://via.placeholder.com/500'],
    features: [
      '16M colors',
      'Voice control',
      'WiFi enabled',
      'Energy efficient',
      'Schedule timers'
    ],
    specifications: {
      'Brightness': '800 lumens',
      'Lifespan': '25,000 hours',
      'Power': '9W',
      'Compatibility': 'Alexa, Google Home'
    }
  },
  {
    id: 11,
    name: 'Running Shoes Pro',
    price: 119.99,
    oldPrice: 159.99,
    rating: 4.8,
    reviews: 445,
    category: 'Sports',
    description: 'Lightweight running shoes with responsive cushioning, breathable mesh, and durable outsole.',
    inStock: true,
    stock: 78,
    images: ['https://via.placeholder.com/500'],
    features: [
      'Responsive cushioning',
      'Breathable mesh',
      'Lightweight design',
      'Durable outsole',
      'Arch support'
    ],
    specifications: {
      'Weight': '280g',
      'Drop': '10mm',
      'Upper': 'Mesh',
      'Sole': 'Rubber'
    }
  },
  {
    id: 12,
    name: 'Coffee Maker Deluxe',
    price: 149.99,
    oldPrice: 199.99,
    rating: 4.7,
    reviews: 334,
    category: 'Home',
    description: 'Programmable coffee maker with thermal carafe, brew strength control, and auto-shutoff.',
    inStock: true,
    stock: 45,
    images: ['https://via.placeholder.com/500'],
    features: [
      'Programmable',
      'Thermal carafe',
      'Brew strength control',
      'Auto-shutoff',
      '12-cup capacity'
    ],
    specifications: {
      'Capacity': '12 cups',
      'Carafe': 'Thermal stainless steel',
      'Timer': '24-hour',
      'Power': '900W'
    }
  }
];

// API Functions
export async function getAllProducts(): Promise<Product[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return MOCK_PRODUCTS;
}

export async function getProductById(id: number): Promise<Product | null> {
  await new Promise(resolve => setTimeout(resolve, 300));
  return MOCK_PRODUCTS.find(p => p.id === id) || null;
}

export async function getProductsByCategory(category: string): Promise<Product[]> {
  await new Promise(resolve => setTimeout(resolve, 400));
  return MOCK_PRODUCTS.filter(p => 
    p.category.toLowerCase() === category.toLowerCase()
  );
}

export async function searchProducts(query: string): Promise<Product[]> {
  await new Promise(resolve => setTimeout(resolve, 400));
  const lowerQuery = query.toLowerCase();
  return MOCK_PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(lowerQuery) ||
    p.description.toLowerCase().includes(lowerQuery) ||
    p.category.toLowerCase().includes(lowerQuery)
  );
}

export interface FilterOptions {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  inStock?: boolean;
  sortBy?: 'price-asc' | 'price-desc' | 'rating' | 'newest';
}

export async function filterProducts(options: FilterOptions): Promise<Product[]> {
  await new Promise(resolve => setTimeout(resolve, 400));
  
  let filtered = [...MOCK_PRODUCTS];

  // Filter by category
  if (options.category && options.category !== 'all') {
    filtered = filtered.filter(p => 
      p.category.toLowerCase() === options.category!.toLowerCase()
    );
  }

  // Filter by price range
  if (options.minPrice !== undefined) {
    filtered = filtered.filter(p => p.price >= options.minPrice!);
  }
  if (options.maxPrice !== undefined) {
    filtered = filtered.filter(p => p.price <= options.maxPrice!);
  }

  // Filter by rating
  if (options.minRating !== undefined) {
    filtered = filtered.filter(p => p.rating >= options.minRating!);
  }

  // Filter by stock
  if (options.inStock) {
    filtered = filtered.filter(p => p.inStock && p.stock > 0);
  }

  // Sort
  if (options.sortBy) {
    switch (options.sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        filtered.sort((a, b) => b.id - a.id);
        break;
    }
  }

  return filtered;
}

export function getCategories(): string[] {
  return Array.from(new Set(MOCK_PRODUCTS.map(p => p.category)));
}

export function getFeaturedProducts(limit: number = 4): Product[] {
  return MOCK_PRODUCTS
    .filter(p => p.badge)
    .slice(0, limit);
}

export function getBestSellers(limit: number = 4): Product[] {
  return MOCK_PRODUCTS
    .sort((a, b) => b.reviews - a.reviews)
    .slice(0, limit);
}

export function getRelatedProducts(productId: number, limit: number = 4): Product[] {
  const product = MOCK_PRODUCTS.find(p => p.id === productId);
  if (!product) return [];
  
  return MOCK_PRODUCTS
    .filter(p => 
      p.id !== productId && 
      p.category === product.category
    )
    .slice(0, limit);
}
