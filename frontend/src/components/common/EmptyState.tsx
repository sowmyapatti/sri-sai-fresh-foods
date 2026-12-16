import type { ReactNode } from 'react';
import { PackageOpen } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
}

export function EmptyState({ title, description, icon, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-brown/20 bg-white/70 px-6 py-14 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cream text-orange">
        {icon || <PackageOpen className="h-7 w-7" />}
      </div>
      <h3 className="mt-4 font-display text-xl font-semibold text-brown">{title}</h3>
      {description && (
        <p className="mt-2 max-w-md text-sm text-brown-light">{description}</p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
