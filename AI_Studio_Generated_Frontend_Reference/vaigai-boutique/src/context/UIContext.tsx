import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { ToastMessage } from '../types/storefront';

interface UIContextValue {
  isSearchOpen: boolean;
  isMobileMenuOpen: boolean;
  isSizeGuideOpen: boolean;
  activeReelIndex: number | null;
  toasts: ToastMessage[];
  openSearch: () => void;
  closeSearch: () => void;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  openSizeGuide: () => void;
  closeSizeGuide: () => void;
  openReel: (index: number) => void;
  closeReel: () => void;
  setActiveReelIndex: React.Dispatch<React.SetStateAction<number | null>>;
  showToast: (message: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
}

const UIContext = createContext<UIContextValue | null>(null);

export const UIProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [activeReelIndex, setActiveReelIndex] = useState<number | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const timersRef = useRef<Map<string, number>>(new Map());

  const dismissToast = useCallback((id: string) => {
    const t = timersRef.current.get(id);
    if (t !== undefined) {
      window.clearTimeout(t);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastMessage['type'] = 'info') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
      const timerId = window.setTimeout(() => {
        timersRef.current.delete(id);
        dismissToast(id);
      }, 3200);
      timersRef.current.set(id, timerId);
    },
    [dismissToast],
  );

  useEffect(() => {
    const map = timersRef.current;
    return () => {
      map.forEach((t) => window.clearTimeout(t));
      map.clear();
    };
  }, []);

  return (
    <UIContext.Provider
      value={{
        isSearchOpen,
        isMobileMenuOpen,
        isSizeGuideOpen,
        activeReelIndex,
        toasts,
        openSearch: () => setIsSearchOpen(true),
        closeSearch: () => setIsSearchOpen(false),
        openMobileMenu: () => setIsMobileMenuOpen(true),
        closeMobileMenu: () => setIsMobileMenuOpen(false),
        openSizeGuide: () => setIsSizeGuideOpen(true),
        closeSizeGuide: () => setIsSizeGuideOpen(false),
        openReel: (idx: number) => setActiveReelIndex(idx),
        closeReel: () => setActiveReelIndex(null),
        setActiveReelIndex,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </UIContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export function useUI(): UIContextValue {
  const ctx = useContext(UIContext);
  if (!ctx) {
    throw new Error('useUI must be used within UIProvider');
  }
  return ctx;
}
