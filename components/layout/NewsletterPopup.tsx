'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { X, Mail, Gift } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export function NewsletterPopup() {
  const { addToast } = useStore();
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Check if user has already subscribed or dismissed
    const hasSubscribed = localStorage.getItem('newsletter_subscribed');
    const hasDismissed = localStorage.getItem('newsletter_dismissed');
    const dismissedAt = localStorage.getItem('newsletter_dismissed_at');

    if (hasSubscribed || hasDismissed) {
      // Don't show if subscribed or dismissed within last 7 days
      if (dismissedAt) {
        const daysSinceDismissed = (Date.now() - parseInt(dismissedAt)) / (1000 * 60 * 60 * 24);
        if (daysSinceDismissed < 7) {
          return;
        }
      } else {
        return;
      }
    }

    // Show popup after 60 seconds (1 minute) - Better UX
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 60000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    localStorage.setItem('newsletter_dismissed', 'true');
    localStorage.setItem('newsletter_dismissed_at', Date.now().toString());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      addToast('Please enter a valid email address', 'error');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    localStorage.setItem('newsletter_subscribed', 'true');
    addToast('Welcome! Check your email for your 10% discount code.', 'success');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[9998] animate-fade-in"
        onClick={handleClose}
      />

      {/* Popup */}
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
        <Card className="max-w-md w-full border-2 border-primary-500 shadow-2xl animate-scale-in relative">
          {/* Close Button */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 w-8 h-8 bg-neutral-100 dark:bg-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-600 rounded-full flex items-center justify-center transition-colors z-10"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <CardContent className="p-8">
            {/* Icon */}
            <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Mail className="w-10 h-10 text-white" />
            </div>

            {/* Content */}
            <h2 className="text-3xl font-bold text-neutral-900 dark:text-white text-center mb-3">
              Get 10% Off!
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 text-center mb-6">
              Subscribe to our newsletter and receive a 10% discount code for your next purchase!
            </p>

            {/* Benefits */}
            <div className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-4 mb-6">
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <Gift className="w-4 h-4 text-primary-600" />
                  <span className="text-neutral-700 dark:text-neutral-300">
                    Exclusive deals and early access
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Gift className="w-4 h-4 text-primary-600" />
                  <span className="text-neutral-700 dark:text-neutral-300">
                    New product announcements
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Gift className="w-4 h-4 text-primary-600" />
                  <span className="text-neutral-700 dark:text-neutral-300">
                    Special birthday surprises
                  </span>
                </li>
              </ul>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="w-full px-4 py-3 border-2 border-neutral-300 dark:border-neutral-600 rounded-lg focus:border-primary-500 focus:outline-none dark:bg-neutral-900 dark:text-white"
              />
              <Button 
                type="submit" 
                size="lg" 
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Subscribing...' : 'Get My 10% Discount'}
              </Button>
            </form>

            {/* Privacy Note */}
            <p className="text-xs text-neutral-500 dark:text-neutral-400 text-center mt-4">
              We respect your privacy. Unsubscribe anytime.
            </p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
