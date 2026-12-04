import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface ProductImageViewerProps {
  images: string[];
  productName: string;
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const ProductImageViewer: React.FC<ProductImageViewerProps> = ({
  images,
  productName,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  const isOpen = activeIndex !== null && images.length > 0;
  const total = images.length;
  const current = activeIndex ?? 0;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onChangeIndex((current - 1 + total) % total);
      if (e.key === 'ArrowRight') onChangeIndex((current + 1) % total);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, current, total, onClose, onChangeIndex]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[80] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${productName} image viewer`}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close image viewer"
        className="absolute top-4 right-4 z-10 w-11 h-11 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.95]"
      >
        <X className="w-5 h-5" />
      </button>

      {total > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onChangeIndex((current - 1 + total) % total);
          }}
          aria-label="Previous image"
          className="absolute left-3 sm:left-6 z-10 w-11 h-11 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      )}

      <div
        className="relative max-w-3xl max-h-[85vh] flex flex-col items-center transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] scale-100 opacity-100"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={images[current]}
          alt={`${productName} view ${current + 1}`}
          className="max-h-[80vh] w-auto max-w-full rounded-[16px] object-contain shadow-2xl"
        />
        {total > 1 && (
          <p className="mt-3 text-[13px] text-white/80 tabular-nums">
            {current + 1} / {total}
          </p>
        )}
      </div>

      {total > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onChangeIndex((current + 1) % total);
          }}
          aria-label="Next image"
          className="absolute right-3 sm:right-6 z-10 w-11 h-11 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};
