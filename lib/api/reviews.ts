// Mock Reviews Database
export interface Review {
  id: number;
  productId: number;
  userId: number;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  comment: string;
  helpful: number;
  verified: boolean;
  date: string;
  images?: string[];
}

export const MOCK_REVIEWS: Review[] = [
  {
    id: 1,
    productId: 1,
    userId: 1,
    userName: 'Sarah Johnson',
    rating: 5,
    title: 'Amazing sound quality!',
    comment: 'These headphones exceeded my expectations. The noise cancellation is superb and the battery life is excellent. Comfortable for long listening sessions.',
    helpful: 45,
    verified: true,
    date: '2026-06-10',
  },
  {
    id: 2,
    productId: 1,
    userId: 2,
    userName: 'Michael Chen',
    rating: 4,
    title: 'Great but pricey',
    comment: 'Sound quality is fantastic and build quality is solid. Only downside is the price, but you get what you pay for.',
    helpful: 23,
    verified: true,
    date: '2026-06-08',
  },
  {
    id: 3,
    productId: 1,
    userId: 3,
    userName: 'Emily Davis',
    rating: 5,
    title: 'Perfect for work',
    comment: 'Use these daily for work calls and music. The noise cancellation blocks out everything. Battery lasts forever!',
    helpful: 67,
    verified: true,
    date: '2026-06-05',
  },
  {
    id: 4,
    productId: 2,
    userId: 4,
    userName: 'David Wilson',
    rating: 5,
    title: 'Best fitness tracker!',
    comment: 'Tracks everything perfectly. GPS is accurate, heart rate monitor works great, and battery lasts a week. Highly recommend!',
    helpful: 89,
    verified: true,
    date: '2026-06-12',
  },
  {
    id: 5,
    productId: 2,
    userId: 5,
    userName: 'Lisa Martinez',
    rating: 4,
    title: 'Great features',
    comment: 'Love all the features and the display is bright and clear. App could be better but overall very satisfied.',
    helpful: 34,
    verified: true,
    date: '2026-06-09',
  },
];

// API Functions
export async function getReviewsByProduct(productId: number): Promise<Review[]> {
  await new Promise(resolve => setTimeout(resolve, 400));
  return MOCK_REVIEWS.filter(r => r.productId === productId);
}

export async function addReview(review: Omit<Review, 'id' | 'helpful' | 'date'>): Promise<Review> {
  await new Promise(resolve => setTimeout(resolve, 500));
  const newReview: Review = {
    ...review,
    id: MOCK_REVIEWS.length + 1,
    helpful: 0,
    date: new Date().toISOString().split('T')[0],
  };
  MOCK_REVIEWS.push(newReview);
  return newReview;
}

export async function markReviewHelpful(reviewId: number): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 200));
  const review = MOCK_REVIEWS.find(r => r.id === reviewId);
  if (review) {
    review.helpful++;
  }
}

export function getReviewStats(productId: number) {
  const reviews = MOCK_REVIEWS.filter(r => r.productId === productId);
  const total = reviews.length;
  
  if (total === 0) {
    return {
      average: 0,
      total: 0,
      distribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
    };
  }

  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  const average = sum / total;

  const distribution = {
    5: reviews.filter(r => r.rating === 5).length,
    4: reviews.filter(r => r.rating === 4).length,
    3: reviews.filter(r => r.rating === 3).length,
    2: reviews.filter(r => r.rating === 2).length,
    1: reviews.filter(r => r.rating === 1).length,
  };

  return { average, total, distribution };
}
