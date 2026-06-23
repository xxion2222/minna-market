'use client';

import { useTranslation } from '@/lib/hooks/useTranslation';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  label?: boolean;
  className?: string;
}

const sizeMap = {
  sm: 'w-4 h-4',
  md: 'w-8 h-8',
  lg: 'w-12 h-12',
};

export function LoadingSpinner({
  size = 'md',
  label = false,
  className = '',
}: LoadingSpinnerProps) {
  const t = useTranslation();

  return (
    <div className={`flex flex-col items-center justify-center gap-3 ${className}`}>
      <div
        className={`${sizeMap[size]} border-2 border-primary-900/20 border-t-primary-900 rounded-full animate-spin`}
      />
      {label && (
        <p className="text-sm text-gray-600">{t('common.loading')}</p>
      )}
    </div>
  );
}
