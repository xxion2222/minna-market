'use client';

import { CheckCircle2, ShieldCheck, Briefcase } from 'lucide-react';
import { useTranslation } from '@/lib/hooks/useTranslation';

type VerificationTier = 'phone' | 'id' | 'trade';

interface VerificationBadgeProps {
  tier: VerificationTier;
  className?: string;
}

const iconMap: Record<VerificationTier, React.ReactNode> = {
  phone: <CheckCircle2 className="w-4 h-4" />,
  id: <ShieldCheck className="w-4 h-4" />,
  trade: <Briefcase className="w-4 h-4" />,
};

const tierMap: Record<VerificationTier, string> = {
  phone: 'verification.phone',
  id: 'verification.id',
  trade: 'verification.trade',
};

export function VerificationBadge({
  tier,
  className = '',
}: VerificationBadgeProps) {
  const t = useTranslation();

  return (
    <div
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 bg-success/10 text-success rounded-full text-xs font-medium ${className}`}
    >
      {iconMap[tier]}
      <span>{t(tierMap[tier])}</span>
    </div>
  );
}
