import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  viewAllTo?: string;
  viewAllLabel?: string;
  onPrev?: () => void;
  onNext?: () => void;
  disablePrev?: boolean;
  disableNext?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  viewAllTo,
  viewAllLabel = 'View all',
  onPrev,
  onNext,
  disablePrev = false,
  disableNext = false,
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
      <div>
        <h2 className="font-serif-ed text-[32px] sm:text-[42px] lg:text-[48px] font-medium leading-[1.1] text-[var(--ink)] text-balance">
          {title}
        </h2>
        <div className="gold-dots" aria-hidden="true">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} />
          ))}
        </div>
        {subtitle && (
          <p className="mt-3.5 text-[15px] leading-[1.7] text-[var(--muted)] max-w-[40em]">
            {subtitle}
          </p>
        )}
      </div>

      {(onPrev || onNext || viewAllTo) && (
        <div className="flex items-center gap-3 shrink-0">
          {onPrev && onNext && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onPrev}
                disabled={disablePrev}
                aria-label={`Previous ${title.toLowerCase()}`}
                className="w-9 h-9 rounded-full border border-[var(--line)] bg-white flex items-center justify-center text-[var(--ink)] disabled:opacity-40 hover:border-[var(--brand)] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onNext}
                disabled={disableNext}
                aria-label={`Next ${title.toLowerCase()}`}
                className="w-9 h-9 rounded-full border border-[var(--line)] bg-white flex items-center justify-center text-[var(--ink)] disabled:opacity-40 hover:border-[var(--brand)] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {viewAllTo && (
            <Link
              to={viewAllTo}
              className="text-[14px] font-semibold text-[var(--brand)] hover:underline"
            >
              {viewAllLabel}
            </Link>
          )}
        </div>
      )}
    </div>
  );
};
