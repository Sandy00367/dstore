import React from 'react';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string | number;
  height?: string | number;
  animation?: 'pulse' | 'wave' | 'none';
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className = '',
  variant = 'rectangular',
  width,
  height,
  animation = 'pulse',
}) => {
  const baseClasses = 'bg-neutral-200 dark:bg-neutral-700';
  
  const variantClasses = {
    text: 'rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-lg',
  };

  const animationClasses = {
    pulse: 'animate-pulse',
    wave: 'animate-shimmer bg-gradient-to-r from-neutral-200 via-neutral-300 to-neutral-200 dark:from-neutral-700 dark:via-neutral-600 dark:to-neutral-700 bg-[length:200%_100%]',
    none: '',
  };

  const style: React.CSSProperties = {
    width: width || '100%',
    height: height || (variant === 'text' ? '1em' : '100%'),
  };

  return (
    <div
      className={`${baseClasses} ${variantClasses[variant]} ${animationClasses[animation]} ${className}`}
      style={style}
    />
  );
};

// Preset skeleton components
export const SkeletonText: React.FC<{ lines?: number; className?: string }> = ({ 
  lines = 1, 
  className = '' 
}) => {
  return (
    <div className={`space-y-2 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton 
          key={i} 
          variant="text" 
          height="1rem"
          width={i === lines - 1 ? '80%' : '100%'}
        />
      ))}
    </div>
  );
};

export const SkeletonCard: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`border-2 border-neutral-200 dark:border-neutral-700 rounded-xl p-6 ${className}`}>
      <Skeleton variant="rectangular" height="200px" className="mb-4" />
      <Skeleton variant="text" height="1.5rem" className="mb-3" />
      <SkeletonText lines={2} />
      <div className="flex gap-3 mt-4">
        <Skeleton variant="rectangular" height="40px" width="100px" />
        <Skeleton variant="rectangular" height="40px" width="100px" />
      </div>
    </div>
  );
};

export const SkeletonProductCard: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`border-2 border-neutral-200 dark:border-neutral-700 rounded-xl overflow-hidden ${className}`}>
      <Skeleton variant="rectangular" height="250px" />
      <div className="p-4">
        <Skeleton variant="text" height="1.25rem" className="mb-2" />
        <Skeleton variant="text" height="1rem" width="60%" className="mb-3" />
        <div className="flex items-center justify-between">
          <Skeleton variant="text" height="1.5rem" width="80px" />
          <Skeleton variant="circular" width="40px" height="40px" />
        </div>
      </div>
    </div>
  );
};

export const SkeletonAvatar: React.FC<{ size?: 'sm' | 'md' | 'lg'; className?: string }> = ({ 
  size = 'md', 
  className = '' 
}) => {
  const sizes = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
  };

  return <Skeleton variant="circular" className={`${sizes[size]} ${className}`} />;
};

export const SkeletonButton: React.FC<{ className?: string }> = ({ className = '' }) => {
  return <Skeleton variant="rectangular" height="44px" width="120px" className={className} />;
};

export const SkeletonTable: React.FC<{ rows?: number; columns?: number; className?: string }> = ({ 
  rows = 5, 
  columns = 4,
  className = '' 
}) => {
  return (
    <div className={`space-y-3 ${className}`}>
      {/* Header */}
      <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
        {Array.from({ length: columns }).map((_, i) => (
          <Skeleton key={`header-${i}`} variant="text" height="1.5rem" />
        ))}
      </div>
      {/* Rows */}
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={`row-${rowIndex}`} className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
          {Array.from({ length: columns }).map((_, colIndex) => (
            <Skeleton key={`cell-${rowIndex}-${colIndex}`} variant="text" height="1rem" />
          ))}
        </div>
      ))}
    </div>
  );
};
