'use client';

import { useState } from 'react';
import { Button } from './Button';
import { Loader } from './Loader';

interface OptimisticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  onAction: () => Promise<void>;
  successMessage?: string;
  errorMessage?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loadingText?: string;
  successIcon?: React.ReactNode;
}

export const OptimisticButton: React.FC<OptimisticButtonProps> = ({
  children,
  onAction,
  successMessage,
  errorMessage,
  variant = 'primary',
  size = 'md',
  loadingText,
  successIcon,
  ...props
}) => {
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleClick = async () => {
    setState('loading');
    try {
      await onAction();
      setState('success');
      setTimeout(() => setState('idle'), 2000);
    } catch (error) {
      setState('error');
      setTimeout(() => setState('idle'), 2000);
    }
  };

  const getContent = () => {
    switch (state) {
      case 'loading':
        return (
          <>
            <Loader size="sm" className="mr-2" />
            {loadingText || 'Processing...'}
          </>
        );
      case 'success':
        return (
          <>
            {successIcon}
            {successMessage || 'Success!'}
          </>
        );
      case 'error':
        return errorMessage || 'Failed. Try again.';
      default:
        return children;
    }
  };

  return (
    <Button
      {...props}
      variant={variant}
      size={size}
      onClick={handleClick}
      disabled={state === 'loading' || props.disabled}
      className={`transition-all ${props.className || ''} ${
        state === 'success' ? 'bg-green-600 hover:bg-green-700' : ''
      } ${
        state === 'error' ? 'bg-red-600 hover:bg-red-700' : ''
      }`}
    >
      {getContent()}
    </Button>
  );
};
