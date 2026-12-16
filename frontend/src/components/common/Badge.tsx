import type { ReactNode } from 'react';

interface BadgeProps {
  variant?: 'fresh' | 'orange' | 'brown' | 'neutral';
  children: ReactNode;
  className?: string;
}

const variantClasses: Record<NonNullable<BadgeProps['variant']>, string> = {
  fresh: 'bg-green/10 text-green border-green/20',
  orange: 'bg-orange/10 text-orange-dark border-orange/20',
  brown: 'bg-brown/10 text-brown border-brown/20',
  neutral: 'bg-cream text-brown-light border-brown/15',
};

export function Badge({ variant = 'fresh', children, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-wide ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
