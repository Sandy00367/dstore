'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Share2, Mail, Link2, Check } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

interface SocialShareProps {
  productName: string;
  productUrl?: string;
}

export function SocialShare({ productName, productUrl }: SocialShareProps) {
  const { addToast } = useStore();
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [copied, setCopied] = useState(false);

  const url = productUrl || (typeof window !== 'undefined' ? window.location.href : '');
  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(`Check out ${productName} on SDStore!`);

  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedText}`,
    email: `mailto:?subject=${encodeURIComponent(productName)}&body=${encodedText}%20${encodedUrl}`,
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      addToast('Link copied to clipboard!', 'success');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      addToast('Failed to copy link', 'error');
    }
  };

  const handleShare = (platform: string) => {
    addToast(`Sharing on ${platform}...`, 'info');
    setShowShareMenu(false);
  };

  return (
    <div className="relative">
      <Button
        variant="outline"
        size="sm"
        onClick={() => setShowShareMenu(!showShareMenu)}
        className="relative"
      >
        <Share2 className="w-4 h-4 mr-2" />
        Share
      </Button>

      {showShareMenu && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-40"
            onClick={() => setShowShareMenu(false)}
          />
          
          {/* Share Menu */}
          <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-neutral-800 rounded-xl shadow-2xl border-2 border-neutral-200 dark:border-neutral-700 z-50 animate-scale-in">
            <div className="p-4">
              <h3 className="text-sm font-bold text-neutral-900 dark:text-white mb-3">
                Share this product
              </h3>
              <div className="space-y-2">
                {/* Facebook */}
                <a
                  href={shareLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleShare('Facebook')}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors group"
                >
                  <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <span className="text-white font-bold text-lg">f</span>
                  </div>
                  <span className="text-sm font-medium text-neutral-900 dark:text-white">
                    Share on Facebook
                  </span>
                </a>

                {/* Twitter */}
                <a
                  href={shareLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleShare('Twitter')}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors group"
                >
                  <div className="w-10 h-10 bg-sky-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <span className="text-white font-bold text-lg">𝕏</span>
                  </div>
                  <span className="text-sm font-medium text-neutral-900 dark:text-white">
                    Share on Twitter
                  </span>
                </a>

                {/* Email */}
                <a
                  href={shareLinks.email}
                  onClick={() => handleShare('Email')}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors group"
                >
                  <div className="w-10 h-10 bg-neutral-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-sm font-medium text-neutral-900 dark:text-white">
                    Share via Email
                  </span>
                </a>

                {/* Copy Link */}
                <button
                  onClick={handleCopyLink}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors group"
                >
                  <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    {copied ? (
                      <Check className="w-5 h-5 text-white" />
                    ) : (
                      <Link2 className="w-5 h-5 text-white" />
                    )}
                  </div>
                  <span className="text-sm font-medium text-neutral-900 dark:text-white">
                    {copied ? 'Link Copied!' : 'Copy Link'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
