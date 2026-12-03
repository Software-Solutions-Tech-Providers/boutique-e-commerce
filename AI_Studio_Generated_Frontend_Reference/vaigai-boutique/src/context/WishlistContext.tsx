import React, { createContext, useContext, useEffect, useState } from 'react';

interface WishlistContextValue {
  savedIds: string[];
  recentlyViewedIds: string[];
  isSaved: (productId: string) => boolean;
  toggleSave: (productId: string) => boolean;
  recordView: (productId: string) => void;
}

const WISHLIST_KEY = 'vaigai_boutique_wishlist_v1';
const RECENT_KEY = 'vaigai_boutique_recent_v1';

const WishlistContext = createContext<WishlistContextValue | null>(null);

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(WISHLIST_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) && parsed.every((x) => typeof x === 'string') ? parsed : [];
    } catch {
      return [];
    }
  });

  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(RECENT_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) && parsed.every((x) => typeof x === 'string') ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(savedIds));
    } catch {
      // ignore
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(recentlyViewedIds));
    } catch {
      // ignore
    }
  }, [recentlyViewedIds]);

  const isSaved = (productId: string) => savedIds.includes(productId);

  const toggleSave = (productId: string): boolean => {
    const added = !savedIds.includes(productId);
    setSavedIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [productId, ...prev],
    );
    return added;
  };

  const recordView = (productId: string) => {
    setRecentlyViewedIds((prev) => {
      const filtered = prev.filter((id) => id !== productId);
      return [productId, ...filtered].slice(0, 6);
    });
  };

  return (
    <WishlistContext.Provider
      value={{ savedIds, recentlyViewedIds, isSaved, toggleSave, recordView }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export function useWishlist(): WishlistContextValue {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error('useWishlist must be used within WishlistProvider');
  }
  return ctx;
}
