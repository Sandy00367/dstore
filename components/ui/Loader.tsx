import React from 'react';
import { cn } from '@/lib/utils';

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'spinner' | 'dots' | 'pulse';
  className?: string;
}

export const Loader: React.FC<LoaderProps> = ({
  size = 'md',
  variant = 'spinner',
  className,
}) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };
  
  if (variant === 'spinner') {
    return (
      <div className={cn('inline-block', className)}>
        <svg
          className={cn('animate-spin text-primary-600', sizes[size])}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
      </div>
    );
  }
  
  if (variant === 'dots') {
    return (
      <div className={cn('flex space-x-2', className)}>
        <div className={cn('rounded-full bg-primary-600 animate-bounce', sizes[size])} style={{ animationDelay: '0ms' }}></div>
        <div className={cn('rounded-full bg-primary-600 animate-bounce', sizes[size])} style={{ animationDelay: '150ms' }}></div>
        <div className={cn('rounded-full bg-primary-600 animate-bounce', sizes[size])} style={{ animationDelay: '300ms' }}></div>
      </div>
    );
  }
  
  if (variant === 'pulse') {
    return (
      <div className={cn('rounded-full bg-primary-600 animate-pulse', sizes[size], className)}></div>
    );
  }
  
  return null;
};

export const LoadingScreen: React.FC<{ text?: string }> = ({ text = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <Loader size="lg" />
      <p className="mt-4 text-neutral-600 dark:text-neutral-400">{text}</p>
    </div>
  );
};
