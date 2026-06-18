// Delivery Tracking API with Mock Data

export interface TrackingEvent {
  id: string;
  status: string;
  location: string;
  timestamp: string;
  description: string;
  isCompleted: boolean;
}

export interface DeliveryInfo {
  trackingNumber: string;
  orderId: string;
  currentStatus: 'pending' | 'picked_up' | 'in_transit' | 'out_for_delivery' | 'delivered' | 'failed';
  estimatedDelivery: string;
  carrier: string;
  service: string;
  origin: string;
  destination: string;
  events: TrackingEvent[];
}

export interface DeliveryHistory {
  orderId: string;
  trackingNumber: string;
  deliveredDate: string;
  productName: string;
  productImage?: string;
  rating?: number;
}

// Mock tracking data
export const MOCK_TRACKING_DATA: Record<string, DeliveryInfo> = {
  'TRK123456789': {
    trackingNumber: 'TRK123456789',
    orderId: 'ORD-2026-001',
    currentStatus: 'delivered',
    estimatedDelivery: '2026-06-15',
    carrier: 'FedEx',
    service: 'Express Delivery',
    origin: 'Los Angeles, CA',
    destination: 'New York, NY',
    events: [
      {
        id: '1',
        status: 'Order Placed',
        location: 'New York, NY',
        timestamp: '2026-06-10T10:30:00Z',
        description: 'Your order has been confirmed and is being prepared',
        isCompleted: true,
      },
      {
        id: '2',
        status: 'Picked Up',
        location: 'Los Angeles, CA',
        timestamp: '2026-06-11T08:15:00Z',
        description: 'Package picked up by carrier',
        isCompleted: true,
      },
      {
        id: '3',
        status: 'In Transit',
        location: 'Phoenix, AZ',
        timestamp: '2026-06-12T14:30:00Z',
        description: 'Package in transit to sorting facility',
        isCompleted: true,
      },
      {
        id: '4',
        status: 'In Transit',
        location: 'Dallas, TX',
        timestamp: '2026-06-13T09:45:00Z',
        description: 'Package arrived at regional facility',
        isCompleted: true,
      },
      {
        id: '5',
        status: 'Out for Delivery',
        location: 'New York, NY',
        timestamp: '2026-06-15T07:20:00Z',
        description: 'Package is out for delivery',
        isCompleted: true,
      },
      {
        id: '6',
        status: 'Delivered',
        location: 'New York, NY',
        timestamp: '2026-06-15T14:20:00Z',
        description: 'Package delivered successfully - signed by John Doe',
        isCompleted: true,
      },
    ],
  },
  'TRK987654321': {
    trackingNumber: 'TRK987654321',
    orderId: 'ORD-2026-002',
    currentStatus: 'out_for_delivery',
    estimatedDelivery: '2026-06-17',
    carrier: 'UPS',
    service: 'Standard Shipping',
    origin: 'San Francisco, CA',
    destination: 'New York, NY',
    events: [
      {
        id: '1',
        status: 'Order Placed',
        location: 'New York, NY',
        timestamp: '2026-06-14T15:45:00Z',
        description: 'Your order has been confirmed and is being prepared',
        isCompleted: true,
      },
      {
        id: '2',
        status: 'Picked Up',
        location: 'San Francisco, CA',
        timestamp: '2026-06-15T09:30:00Z',
        description: 'Package picked up by carrier',
        isCompleted: true,
      },
      {
        id: '3',
        status: 'In Transit',
        location: 'Salt Lake City, UT',
        timestamp: '2026-06-16T11:20:00Z',
        description: 'Package in transit',
        isCompleted: true,
      },
      {
        id: '4',
        status: 'Out for Delivery',
        location: 'New York, NY',
        timestamp: '2026-06-17T06:15:00Z',
        description: 'Package is out for delivery today',
        isCompleted: true,
      },
      {
        id: '5',
        status: 'Delivered',
        location: 'New York, NY',
        timestamp: '',
        description: 'Package will be delivered by end of day',
        isCompleted: false,
      },
    ],
  },
};

export const MOCK_DELIVERY_HISTORY: DeliveryHistory[] = [
  {
    orderId: 'ORD-2026-001',
    trackingNumber: 'TRK123456789',
    deliveredDate: '2026-06-15',
    productName: 'Premium Wireless Headphones & Speaker',
    rating: 5,
  },
  {
    orderId: 'ORD-2025-085',
    trackingNumber: 'TRK555444333',
    deliveredDate: '2026-05-28',
    productName: 'Smart Home Security Camera',
    rating: 4,
  },
  {
    orderId: 'ORD-2025-072',
    trackingNumber: 'TRK111222333',
    deliveredDate: '2026-05-10',
    productName: 'Ergonomic Office Chair',
    rating: 5,
  },
];

// API Functions
export async function getTrackingInfo(trackingNumber: string): Promise<DeliveryInfo | null> {
  await new Promise(resolve => setTimeout(resolve, 500));
  return MOCK_TRACKING_DATA[trackingNumber] || null;
}

export async function getTrackingByOrderId(orderId: string): Promise<DeliveryInfo | null> {
  await new Promise(resolve => setTimeout(resolve, 500));
  const tracking = Object.values(MOCK_TRACKING_DATA).find(t => t.orderId === orderId);
  return tracking || null;
}

export async function getDeliveryHistory(): Promise<DeliveryHistory[]> {
  await new Promise(resolve => setTimeout(resolve, 300));
  return MOCK_DELIVERY_HISTORY;
}

export function getStatusColor(status: DeliveryInfo['currentStatus']): string {
  const colors = {
    pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    picked_up: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    in_transit: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    out_for_delivery: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    delivered: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    failed: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  };
  return colors[status];
}

export function getStatusProgress(status: DeliveryInfo['currentStatus']): number {
  const progress = {
    pending: 10,
    picked_up: 25,
    in_transit: 50,
    out_for_delivery: 75,
    delivered: 100,
    failed: 0,
  };
  return progress[status];
}

export function formatTrackingStatus(status: string): string {
  return status
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
