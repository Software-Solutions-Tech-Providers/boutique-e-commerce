import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { BLOUSE_SIZE_GUIDE } from '../../data/pincodes';
import { useUI } from '../../context/UIContext';

export const SizeGuideModal: React.FC = () => {
  const { isSizeGuideOpen, closeSizeGuide } = useUI();
  const [mounted, setMounted] = useState(isSizeGuideOpen);
  const [prevOpen, setPrevOpen] = useState(isSizeGuideOpen);

  if (isSizeGuideOpen !== prevOpen) {
    setPrevOpen(isSizeGuideOpen);
    if (isSizeGuideOpen) {
      setMounted(true);
    }
  }

  useEffect(() => {
    if (isSizeGuideOpen || !mounted) return;
    const timer = window.setTimeout(() => setMounted(false), 200);
    return () => window.clearTimeout(timer);
  }, [isSizeGuideOpen, mounted]);

  useEffect(() => {
    if (!isSizeGuideOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSizeGuide();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSizeGuideOpen, closeSizeGuide]);

  if (!mounted) return null;

  const state = isSizeGuideOpen ? 'open' : 'closing';

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center p-4 ${isSizeGuideOpen ? '' : 'pointer-events-none'}`}
      role="dialog"
      aria-modal="true"
      aria-label="Blouse and garment size guide"
      aria-hidden={!isSizeGuideOpen || undefined}
      onClick={closeSizeGuide}
    >
      <div
        data-state={state}
        className="vb-backdrop fixed inset-0 bg-[#250A14]/50 backdrop-blur-[2px]"
      />
      <div
        data-state={state}
        onAnimationEnd={(e) => {
          if (!isSizeGuideOpen && e.target === e.currentTarget) setMounted(false);
        }}
        className="vb-modal-panel relative z-10 w-full max-w-[540px] bg-[var(--bg)] rounded-[24px] border border-[var(--line)] shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h2 className="font-serif-ed text-[28px] font-medium text-[var(--ink)] leading-tight">
              Blouse &amp; drape size guide
            </h2>
            <p className="text-[14px] text-[var(--muted)] mt-1">
              Standard blouse measurements in inches for custom stitching requests.
            </p>
          </div>
          <button
            type="button"
            onClick={closeSizeGuide}
            aria-label="Close size guide"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--muted)] hover:bg-[var(--tint)] press-tactile"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-x-auto rounded-[16px] border border-[var(--line)] bg-white">
          <table className="w-full text-left text-[14px] tabular-nums">
            <thead className="bg-[var(--tint)] text-[var(--brand)] font-semibold text-[13px]">
              <tr>
                <th className="py-3 px-4">Size</th>
                <th className="py-3 px-4">Bust</th>
                <th className="py-3 px-4">Under-bust</th>
                <th className="py-3 px-4">Shoulder</th>
                <th className="py-3 px-4">Sleeve</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)] text-[var(--ink)]">
              {BLOUSE_SIZE_GUIDE.map((row) => (
                <tr key={row.size}>
                  <td className="py-2.5 px-4 font-semibold">{row.size}</td>
                  <td className="py-2.5 px-4">{row.bustIn}</td>
                  <td className="py-2.5 px-4">{row.underBustIn}</td>
                  <td className="py-2.5 px-4">{row.shoulderIn}</td>
                  <td className="py-2.5 px-4">{row.sleeveIn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-[13px] text-[var(--muted)] leading-relaxed">
          All Vaigai Boutique sarees measure <strong>5.5 metres</strong> in drape length with an
          attached <strong>0.85m–0.95m</strong> unstitched blouse piece. Custom blouse tailoring and
          fall-pico are available on bridal &amp; WhatsApp concierge requests.
        </p>
      </div>
    </div>
  );
};
