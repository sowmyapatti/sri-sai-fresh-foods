import { useState } from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'h-14 w-auto',
  md: 'h-20 w-auto',
  lg: 'h-32 w-auto',
};

export function BrandLogo({ className = '', size = 'md' }: BrandLogoProps) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <span className={`font-display font-bold text-brown tracking-tight ${className}`}>
        Sri Sai Fresh Foods
      </span>
    );
  }

  return (
    <img
      src="/assets/logo.png"
      alt="Sri Sai Fresh Foods Logo"
      onError={() => setImgError(true)}
      className={`object-contain select-none ${sizeClasses[size]} ${className}`}
    />
  );
}
