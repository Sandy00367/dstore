'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { AlertCircle, Home, RefreshCcw } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center">
        {/* Error Icon */}
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-br from-red-500 to-orange-600 rounded-full mb-4">
            <AlertCircle className="w-16 h-16 text-white" />
          </div>
        </div>

        {/* Error Message */}
        <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
          Something Went Wrong
        </h1>
        <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-2 max-w-md mx-auto">
          We're sorry, but something unexpected happened.
        </p>
        <p className="text-sm text-neutral-500 dark:text-neutral-500 mb-8">
          Don't worry, this has been logged and we'll look into it.
        </p>

        {/* Error Details (only in development) */}
        {process.env.NODE_ENV === 'development' && (
          <div className="mb-8 bg-neutral-100 dark:bg-neutral-800 rounded-xl p-6 text-left max-w-xl mx-auto">
            <h3 className="text-sm font-bold text-red-600 dark:text-red-400 mb-2">
              Development Error Details:
            </h3>
            <pre className="text-xs text-neutral-700 dark:text-neutral-300 overflow-auto">
              {error.message}
            </pre>
            {error.digest && (
              <p className="text-xs text-neutral-500 mt-2">
                Error ID: {error.digest}
              </p>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button size="lg" onClick={() => reset()} className="w-full sm:w-auto">
            <RefreshCcw className="w-5 h-5 mr-2" />
            Try Again
          </Button>
          <Link href="/">
            <Button size="lg" variant="outline" className="w-full sm:w-auto">
              <Home className="w-5 h-5 mr-2" />
              Go to Homepage
            </Button>
          </Link>
        </div>

        {/* Help Section */}
        <div className="bg-white dark:bg-neutral-800 rounded-2xl p-8 shadow-xl border-2 border-neutral-200 dark:border-neutral-700">
          <h2 className="text-xl font-bold mb-4 text-neutral-900 dark:text-white">
            Need Help?
          </h2>
          <div className="grid sm:grid-cols-2 gap-6 text-left">
            <div>
              <h3 className="font-semibold mb-2 text-neutral-900 dark:text-white">
                Common Solutions
              </h3>
              <ul className="text-sm text-neutral-600 dark:text-neutral-400 space-y-1">
                <li>• Refresh the page</li>
                <li>• Clear your browser cache</li>
                <li>• Try again in a few minutes</li>
                <li>• Check your internet connection</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-neutral-900 dark:text-white">
                Still Having Issues?
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-3">
                Contact our support team for assistance.
              </p>
              <Link href="/orders">
                <Button size="sm" variant="outline" className="w-full">
                  Contact Support
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 text-xs text-neutral-400 dark:text-neutral-500">
          <p>If the problem persists, please contact our support team.</p>
          {error.digest && (
            <p className="mt-1">Reference ID: {error.digest}</p>
          )}
        </div>
      </div>
    </div>
  );
}
