'use client';

import { MapPin, Star } from 'lucide-react';
import { useTranslation } from '@/lib/hooks/useTranslation';
import { VerificationBadge } from './VerificationBadge';

interface VendorCardProps {
  vendor: {
    id: string;
    name: string;
    category: string;
    rating: number;
    badge?: 'phone' | 'id' | 'trade';
    distance?: string;
  };
  onClick?: (vendorId: string) => void;
}

export function VendorCard({ vendor, onClick }: VendorCardProps) {
  const t = useTranslation();

  return (
    <div
      onClick={() => onClick?.(vendor.id)}
      className="p-4 bg-white rounded-card border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex-1">
          <h3 className="font-heading font-semibold text-lg text-text">
            {vendor.name}
          </h3>
          <p className="text-sm text-gray-600">{vendor.category}</p>
        </div>
        {vendor.badge && <VerificationBadge tier={vendor.badge} />}
      </div>

      <div className="flex items-center gap-4 text-sm">
        <div className="flex items-center gap-1.5 text-yellow-600">
          <Star className="w-4 h-4 fill-current" />
          <span>{vendor.rating.toFixed(1)}</span>
        </div>

        {vendor.distance && (
          <div className="flex items-center gap-1.5 text-gray-600">
            <MapPin className="w-4 h-4" />
            <span>{vendor.distance}</span>
          </div>
        )}
      </div>
    </div>
  );
}
