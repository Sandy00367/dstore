'use client';

import { Star, ThumbsUp, ShieldCheck } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { getReviewsByProduct, getReviewStats, markReviewHelpful, Review } from '@/lib/api/reviews';
import { useStore } from '@/context/StoreContext';

interface ProductReviewsProps {
  productId: number;
}

export function ProductReviews({ productId }: ProductReviewsProps) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [stats, setStats] = useState<ReturnType<typeof getReviewStats> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showWriteReview, setShowWriteReview] = useState(false);
  const { addToast } = useStore();

  useEffect(() => {
    loadReviews();
  }, [productId]);

  async function loadReviews() {
    setIsLoading(true);
    try {
      const [reviewsData, statsData] = await Promise.all([
        getReviewsByProduct(productId),
        Promise.resolve(getReviewStats(productId))
      ]);
      setReviews(reviewsData);
      setStats(statsData);
    } catch (error) {
      console.error('Error loading reviews:', error);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleHelpful(reviewId: number) {
    try {
      await markReviewHelpful(reviewId);
      setReviews(prev =>
        prev.map(r => r.id === reviewId ? { ...r, helpful: r.helpful + 1 } : r)
      );
      addToast('Thank you for your feedback!', 'success');
    } catch (error) {
      addToast('Failed to mark as helpful', 'error');
    }
  }

  if (isLoading) {
    return (
      <div className="py-12 text-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full mx-auto"></div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-neutral-800 rounded-2xl p-6 sm:p-8 shadow-xl">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-neutral-900 dark:text-white">
        Customer Reviews
      </h2>

      {/* Rating Overview */}
      {stats && stats.total > 0 && (
        <div className="grid md:grid-cols-2 gap-8 mb-8 pb-8 border-b border-neutral-200 dark:border-neutral-700">
          {/* Average Rating */}
          <div className="text-center md:text-left">
            <div className="flex items-baseline gap-2 justify-center md:justify-start mb-2">
              <span className="text-5xl font-bold text-neutral-900 dark:text-white">
                {stats.average.toFixed(1)}
              </span>
              <span className="text-2xl text-neutral-500">/ 5</span>
            </div>
            <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-6 h-6 ${
                    i < Math.floor(stats.average)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-neutral-300'
                  }`}
                />
              ))}
            </div>
            <p className="text-neutral-600 dark:text-neutral-400">
              Based on {stats.total} {stats.total === 1 ? 'review' : 'reviews'}
            </p>
          </div>

          {/* Rating Distribution */}
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((rating) => {
              const count = stats.distribution[rating as keyof typeof stats.distribution];
              const percentage = stats.total > 0 ? (count / stats.total) * 100 : 0;
              
              return (
                <div key={rating} className="flex items-center gap-3">
                  <div className="flex items-center gap-1 w-16">
                    <span className="text-sm font-medium">{rating}</span>
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  </div>
                  <div className="flex-1 h-3 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-yellow-400 transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-neutral-600 dark:text-neutral-400 w-12 text-right">
                    {count}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Write Review Button */}
      <div className="mb-6">
        <Button
          size="lg"
          onClick={() => setShowWriteReview(!showWriteReview)}
          className="font-bold"
        >
          {showWriteReview ? 'Cancel' : 'Write a Review'}
        </Button>
      </div>

      {/* Write Review Form */}
      {showWriteReview && (
        <div className="bg-neutral-50 dark:bg-neutral-700 rounded-xl p-6 mb-6">
          <h3 className="text-xl font-bold mb-4 text-neutral-900 dark:text-white">
            Share Your Experience
          </h3>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <button
                    key={rating}
                    type="button"
                    className="p-2 hover:scale-110 transition-transform"
                  >
                    <Star className="w-8 h-8 text-yellow-400 hover:fill-yellow-400" />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Review Title</label>
              <input
                type="text"
                placeholder="Sum up your experience"
                className="w-full px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-neutral-800"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Your Review</label>
              <textarea
                rows={4}
                placeholder="Tell us what you think..."
                className="w-full px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-neutral-800"
              ></textarea>
            </div>
            <Button type="submit" size="lg" className="font-bold">
              Submit Review
            </Button>
          </form>
        </div>
      )}

      {/* Reviews List */}
      <div className="space-y-6">
        {reviews.length === 0 ? (
          <div className="text-center py-12">
            <Star className="w-16 h-16 mx-auto mb-4 text-neutral-300" />
            <p className="text-neutral-600 dark:text-neutral-400">
              No reviews yet. Be the first to review!
            </p>
          </div>
        ) : (
          reviews.map((review) => (
            <div
              key={review.id}
              className="border-b border-neutral-200 dark:border-neutral-700 pb-6 last:border-0"
            >
              {/* Review Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white font-bold">
                    {review.userName.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-neutral-900 dark:text-white">
                        {review.userName}
                      </p>
                      {review.verified && (
                        <div className="flex items-center gap-1 text-xs text-green-600">
                          <ShieldCheck className="w-4 h-4" />
                          Verified
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400">
                      {new Date(review.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < review.rating
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-neutral-300'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Review Content */}
              <h4 className="font-bold text-lg mb-2 text-neutral-900 dark:text-white">
                {review.title}
              </h4>
              <p className="text-neutral-700 dark:text-neutral-300 mb-3 leading-relaxed">
                {review.comment}
              </p>

              {/* Helpful Button */}
              <button
                onClick={() => handleHelpful(review.id)}
                className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400 hover:text-primary-600 transition-colors"
              >
                <ThumbsUp className="w-4 h-4" />
                Helpful ({review.helpful})
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
