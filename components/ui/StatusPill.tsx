'use client';

import { useTranslation } from '@/lib/hooks/useTranslation';

interface StatusPillProps {
  status: string;
  className?: string;
}

const statusColorMap: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  active: 'bg-success/10 text-success',
  inactive: 'bg-gray-100 text-gray-800',
  suspended: 'bg-error/10 text-error',
  verified: 'bg-success/10 text-success',
  unverified: 'bg-gray-100 text-gray-800',
};

export function StatusPill({ status, className = '' }: StatusPillProps) {
  const t = useTranslation();
  const colorClass = statusColorMap[status] || 'bg-gray-100 text-gray-800';

  return (
    <span
      className={`inline-block px-3 py-1.5 rounded-full text-xs font-medium ${colorClass} ${className}`}
    >
      {t(`status.${status}`)}
    </span>
  );
}
