import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { FilterPanelContent, type FilterPanelProps } from './FilterSidebar';

interface MobileFilterSheetProps extends FilterPanelProps {
  open: boolean;
  onClose: () => void;
  resultCount: number;
}

export const MobileFilterSheet: React.FC<MobileFilterSheetProps> = ({
  open,
  onClose,
  resultCount,
  ...panelProps
}) => {
  const [mounted, setMounted] = useState(open);
  const [prevOpen, setPrevOpen] = useState(open);

  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setMounted(true);
    }
  }

  useEffect(() => {
    if (open || !mounted) return;
    const timer = window.setTimeout(() => setMounted(false), 240);
    return () => window.clearTimeout(timer);
  }, [open, mounted]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!mounted) return null;

  const state = open ? 'open' : 'closing';

  return (
    <div
      className={`fixed inset-0 z-[95] lg:hidden flex flex-col justify-end ${open ? '' : 'pointer-events-none'}`}
      role="dialog"
      aria-modal="true"
      aria-label="Filters"
      aria-hidden={!open || undefined}
    >
      <div
        data-state={state}
        className="vb-backdrop fixed inset-0 bg-[#250A14]/50 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div
        data-state={state}
        onAnimationEnd={(e) => {
          if (!open && e.target === e.currentTarget) setMounted(false);
        }}
        className="vb-sheet-bottom relative z-10 bg-[var(--bg)] rounded-t-[28px] max-h-[85vh] flex flex-col shadow-2xl"
      >
        <div className="px-6 py-4 border-b border-[var(--line)] flex items-center justify-between">
          <h2 className="font-serif-ed text-[24px] font-medium text-[var(--ink)]">Filters</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="w-8 h-8 rounded-full border border-[var(--gold)]/60 flex items-center justify-center text-[var(--muted)] hover:bg-[var(--tint)] press-tactile"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          <FilterPanelContent {...panelProps} />
        </div>

        <div className="px-6 py-4 border-t border-[var(--line)] bg-white flex items-center gap-3">
          <button
            type="button"
            onClick={panelProps.onClearAll}
            className="flex-1 h-12 rounded-full border border-[var(--line)] text-[14px] font-semibold text-[var(--muted)] hover:text-[var(--ink)] press-tactile"
          >
            Clear all
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-[1.5] h-12 rounded-full bg-[var(--brand)] text-[var(--on-dark)] text-[14px] font-semibold hover:bg-[var(--brand-hover)] press-tactile"
          >
            Show {resultCount} {resultCount === 1 ? 'piece' : 'pieces'}
          </button>
        </div>
      </div>
    </div>
  );
};
