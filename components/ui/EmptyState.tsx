'use client';

import { useTranslation } from '@/lib/hooks/useTranslation';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  icon,
  title,
  message,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  const t = useTranslation();

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      {icon && <div className="mb-4 text-gray-400">{icon}</div>}
      <h3 className="font-heading font-semibold text-lg text-text mb-2">
        {title}
      </h3>
      <p className="text-sm text-gray-600 text-center mb-6 max-w-sm">{message}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="px-4 py-2 bg-primary-900 text-white rounded-lg text-sm font-medium hover:bg-primary-900/90 transition-colors min-h-tap"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
