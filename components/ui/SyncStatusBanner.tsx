'use client';

import { AlertCircle, Wifi, WifiOff } from 'lucide-react';
import { useTranslation } from '@/lib/hooks/useTranslation';

interface SyncStatusBannerProps {
  pendingUpdates?: number;
  isOffline?: boolean;
  className?: string;
}

export function SyncStatusBanner({
  pendingUpdates = 0,
  isOffline = false,
  className = '',
}: SyncStatusBannerProps) {
  const t = useTranslation();

  if (pendingUpdates === 0 && !isOffline) return null;

  return (
    <div
      className={`flex items-center gap-2.5 px-4 py-3 bg-accent/10 border-b border-accent/20 ${className}`}
    >
      {isOffline ? (
        <>
          <WifiOff className="w-4 h-4 text-accent flex-shrink-0" />
          <p className="text-sm text-accent font-medium">
            {t('common.noConnection')}
          </p>
        </>
      ) : (
        <>
          <AlertCircle className="w-4 h-4 text-accent flex-shrink-0" />
          <p className="text-sm text-accent font-medium">
            {pendingUpdates} update{pendingUpdates !== 1 ? 's' : ''} pending sync
          </p>
        </>
      )}
    </div>
  );
}
