import React from 'react';
import { Star } from 'lucide-react';
import { STORE_RATING } from '../../data/reviews';

interface SocialProofBarProps {
  onOpenReviews: () => void;
  className?: string;
}

export const SocialProofBar: React.FC<SocialProofBarProps> = ({
  onOpenReviews,
  className = '',
}) => {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <button
        type="button"
        onClick={onOpenReviews}
        className="group inline-flex flex-wrap items-center justify-center text-center gap-x-2.5 gap-y-1 px-4 py-1.5 rounded-full bg-[var(--cream)] border border-[var(--soft-line)] text-[13px] text-[var(--ink)] hover:border-[var(--brand)]/40 transition-colors"
      >
        <span className="inline-flex items-center gap-1 text-[var(--brand)] font-semibold tabular-nums">
          <Star className="w-3.5 h-3.5 fill-current" />
          {STORE_RATING.score}/5
        </span>
        <span className="text-[var(--muted)]">
          Loved by <strong className="font-semibold text-[var(--ink)]">{STORE_RATING.count}+</strong> verified buyers
        </span>
        <span className="text-[var(--brand)] font-medium group-hover:underline">
          Read reviews →
        </span>
      </button>
    </div>
  );
};
