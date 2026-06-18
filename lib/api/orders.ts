// Mock Orders Database
export interface ShippingAddress {
  fullName: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone: string;
}

export interface OrderItem {
  productId: number;
  productName: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface Order {
  id: string;
  userId: number;
  items: OrderItem[];
  shippingAddress: ShippingAddress;
  paymentMethod: string;
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
  updatedAt: string;
  trackingNumber?: string;
}

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-2026-001',
    userId: 1,
    items: [
      {
        productId: 1,
        productName: 'Premium Wireless Headphones',
        price: 149.99,
        quantity: 1,
      },
      {
        productId: 6,
        productName: 'Portable Bluetooth Speaker',
        price: 79.99,
        quantity: 2,
      },
    ],
    shippingAddress: {
      fullName: 'John Doe',
      addressLine1: '123 Main Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'United States',
      phone: '+1 (555) 123-4567',
    },
    paymentMethod: 'Credit Card',
    subtotal: 309.97,
    tax: 24.80,
    shipping: 0,
    total: 334.77,
    status: 'delivered',
    createdAt: '2026-06-10T10:30:00Z',
    updatedAt: '2026-06-15T14:20:00Z',
    trackingNumber: 'TRK123456789',
  },
  {
    id: 'ORD-2026-002',
    userId: 1,
    items: [
      {
        productId: 2,
        productName: 'Smart Fitness Watch Pro',
        price: 299.99,
        quantity: 1,
      },
    ],
    shippingAddress: {
      fullName: 'John Doe',
      addressLine1: '123 Main Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'United States',
      phone: '+1 (555) 123-4567',
    },
    paymentMethod: 'PayPal',
    subtotal: 299.99,
    tax: 24.00,
    shipping: 0,
    total: 323.99,
    status: 'shipped',
    createdAt: '2026-06-14T15:45:00Z',
    updatedAt: '2026-06-16T09:30:00Z',
    trackingNumber: 'TRK987654321',
  },
  {
    id: 'ORD-2026-003',
    userId: 1,
    items: [
      {
        productId: 7,
        productName: 'Mechanical Gaming Keyboard',
        price: 129.99,
        quantity: 1,
      },
    ],
    shippingAddress: {
      fullName: 'John Doe',
      addressLine1: '123 Main Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'United States',
      phone: '+1 (555) 123-4567',
    },
    paymentMethod: 'Credit Card',
    subtotal: 129.99,
    tax: 10.40,
    shipping: 5.99,
    total: 146.38,
    status: 'processing',
    createdAt: '2026-06-16T08:20:00Z',
    updatedAt: '2026-06-16T08:20:00Z',
  },
];

// API Functions
export async function getAllOrders(userId: number): Promise<Order[]> {
  await new Promise(resolve => setTimeout(resolve, 500));
  return MOCK_ORDERS.filter(order => order.userId === userId);
}

export async function getOrderById(orderId: string): Promise<Order | null> {
  await new Promise(resolve => setTimeout(resolve, 300));
  return MOCK_ORDERS.find(order => order.id === orderId) || null;
}

export async function createOrder(orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt' | 'status'>): Promise<Order> {
  await new Promise(resolve => setTimeout(resolve, 800));
  
  const newOrder: Order = {
    ...orderData,
    id: `ORD-2026-${String(MOCK_ORDERS.length + 1).padStart(3, '0')}`,
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  
  MOCK_ORDERS.push(newOrder);
  return newOrder;
}

export async function cancelOrder(orderId: string): Promise<boolean> {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const order = MOCK_ORDERS.find(o => o.id === orderId);
  if (order && order.status === 'pending') {
    order.status = 'cancelled';
    order.updatedAt = new Date().toISOString();
    return true;
  }
  return false;
}

export function getOrderStatusColor(status: Order['status']): string {
  const colors = {
    pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400',
    processing: 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400',
    shipped: 'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400',
    delivered: 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400',
    cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400',
  };
  return colors[status];
}

export function getOrderStatusIcon(status: Order['status']): string {
  const icons = {
    pending: '⏳',
    processing: '⚙️',
    shipped: '🚚',
    delivered: '✅',
    cancelled: '❌',
  };
  return icons[status];
}
