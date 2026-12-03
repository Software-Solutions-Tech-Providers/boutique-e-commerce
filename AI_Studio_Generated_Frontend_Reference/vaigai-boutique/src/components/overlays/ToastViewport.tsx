import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useUI } from '../../context/UIContext';
import type { ToastMessage } from '../../types/storefront';

interface RenderedToast extends ToastMessage {
  status: 'entering' | 'open' | 'closing';
}

export const ToastViewport: React.FC = () => {
  const { toasts, dismissToast } = useUI();
  const [rendered, setRendered] = useState<RenderedToast[]>([]);
  const [prevToasts, setPrevToasts] = useState<ToastMessage[]>(toasts);

  if (toasts !== prevToasts) {
    setPrevToasts(toasts);
    const activeIds = new Set(toasts.map((t) => t.id));
    setRendered((prev) => {
      const next: RenderedToast[] = prev.map((entry) =>
        activeIds.has(entry.id)
          ? { ...entry, status: entry.status === 'closing' ? 'open' : entry.status }
          : { ...entry, status: 'closing' },
      );
      const existingIds = new Set(next.map((entry) => entry.id));
      for (const toast of toasts) {
        if (!existingIds.has(toast.id)) {
          next.push({ ...toast, status: 'entering' });
        }
      }
      return next;
    });
  }

  const hasEntering = rendered.some((t) => t.status === 'entering');
  const hasClosing = rendered.some((t) => t.status === 'closing');

  useEffect(() => {
    if (!hasEntering) return;
    const raf = window.requestAnimationFrame(() => {
      setRendered((prev) =>
        prev.map((entry) =>
          entry.status === 'entering' ? { ...entry, status: 'open' } : entry,
        ),
      );
    });
    return () => window.cancelAnimationFrame(raf);
  }, [hasEntering]);

  useEffect(() => {
    if (!hasClosing) return;
    const timer = window.setTimeout(() => {
      setRendered((prev) => prev.filter((entry) => entry.status !== 'closing'));
    }, 260);
    return () => window.clearTimeout(timer);
  }, [hasClosing]);

  if (rendered.length === 0) return null;

  const bottomOffset = import.meta.env.DEV ? 'bottom-24 md:bottom-16' : 'bottom-20 md:bottom-6';

  return (
    <div
      aria-live="polite"
      className={`fixed ${bottomOffset} left-1/2 -translate-x-1/2 z-[110] flex flex-col items-center gap-2 pointer-events-none px-4 w-full max-w-md`}
    >
      {rendered.map((toast) => (
        <div
          key={toast.id}
          role="status"
          data-state={toast.status}
          className="vb-toast-item pointer-events-auto flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[var(--wine)] text-[var(--on-dark)] text-[14px] font-medium shadow-xl border border-white/15 max-w-full"
        >
          <span className="min-w-0 break-words">{toast.message}</span>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="text-white/70 hover:text-white transition-colors press-tactile shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
