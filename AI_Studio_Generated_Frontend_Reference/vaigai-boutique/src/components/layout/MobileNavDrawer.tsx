import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Heart, Truck, User, X } from 'lucide-react';
import { useUI } from '../../context/UIContext';
import { VaigaiBrandMark } from './VaigaiBrandMark';

const DRAWER_LINKS = [
  { label: 'Shop all', to: '/shop' },
  { label: 'Sarees', to: '/shop/sarees' },
  { label: 'Lehengas', to: '/shop/lehengas' },
  { label: 'Kurtis and sets', to: '/shop/kurtis' },
  { label: 'Co-ords', to: '/shop/co-ords' },
  { label: 'Jewellery', to: '/shop/jewellery' },
  { label: 'Bridal edit', to: '/bridal' },
];

export const MobileNavDrawer: React.FC = () => {
  const { isMobileMenuOpen, closeMobileMenu } = useUI();
  const [mounted, setMounted] = useState(isMobileMenuOpen);
  const [prevOpen, setPrevOpen] = useState(isMobileMenuOpen);

  if (isMobileMenuOpen !== prevOpen) {
    setPrevOpen(isMobileMenuOpen);
    if (isMobileMenuOpen) {
      setMounted(true);
    }
  }

  useEffect(() => {
    if (isMobileMenuOpen || !mounted) return;
    const timer = window.setTimeout(() => setMounted(false), 240);
    return () => window.clearTimeout(timer);
  }, [isMobileMenuOpen, mounted]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMobileMenu();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMobileMenuOpen, closeMobileMenu]);

  if (!mounted) return null;

  const state = isMobileMenuOpen ? 'open' : 'closing';

  return (
    <div
      className={`fixed inset-0 z-[90] flex ${isMobileMenuOpen ? '' : 'pointer-events-none'}`}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile menu"
      aria-hidden={!isMobileMenuOpen || undefined}
    >
      <div
        data-state={state}
        className="vb-backdrop fixed inset-0 bg-[#250A14]/45 backdrop-blur-[2px]"
        onClick={closeMobileMenu}
      />
      <aside
        data-state={state}
        onAnimationEnd={(e) => {
          if (!isMobileMenuOpen && e.target === e.currentTarget) setMounted(false);
        }}
        className="vb-drawer-left relative z-10 w-[86%] max-w-[340px] h-full bg-[var(--bg)] shadow-2xl flex flex-col overflow-y-auto px-6 py-6"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="w-8" />
          <Link to="/" onClick={closeMobileMenu}>
            <VaigaiBrandMark compact />
          </Link>
          <button
            type="button"
            onClick={closeMobileMenu}
            aria-label="Close menu"
            className="w-8 h-8 rounded-full border border-[var(--gold)]/60 text-[var(--muted)] flex items-center justify-center hover:bg-[var(--tint)] press-tactile"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav aria-label="Mobile categories" className="divide-y divide-[var(--line)] border-b border-[var(--line)]">
          {DRAWER_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={closeMobileMenu}
              className="flex items-center justify-between py-3.5 font-serif-ed text-[22px] font-medium text-[var(--ink)] hover:text-[var(--brand)]"
            >
              <span>{item.label}</span>
              <ChevronRight className="w-4 h-4 text-[var(--muted)]" strokeWidth={1.6} />
            </Link>
          ))}
        </nav>

        <div className="mt-6 space-y-4 text-[15px] text-[var(--ink)]">
          <Link
            to="/wishlist"
            onClick={closeMobileMenu}
            className="flex items-center gap-3 hover:text-[var(--brand)]"
          >
            <Heart className="w-4 h-4" strokeWidth={1.6} />
            <span>Wishlist</span>
          </Link>
          <Link
            to="/account"
            onClick={closeMobileMenu}
            className="flex items-center gap-3 hover:text-[var(--brand)]"
          >
            <User className="w-4 h-4" strokeWidth={1.6} />
            <span>Your account</span>
          </Link>
          <Link
            to="/track"
            onClick={closeMobileMenu}
            className="flex items-center gap-3 hover:text-[var(--brand)]"
          >
            <Truck className="w-4 h-4" strokeWidth={1.6} />
            <span>Track an order</span>
          </Link>
        </div>
      </aside>
    </div>
  );
};
