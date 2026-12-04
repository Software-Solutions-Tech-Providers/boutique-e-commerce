import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User } from 'lucide-react';
import { MAIN_NAV_ITEMS } from '../../data/navigation';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useUI } from '../../context/UIContext';
import { VaigaiBrandMark } from './VaigaiBrandMark';

interface SiteHeaderProps {
  dark?: boolean;
}

export const SiteHeader: React.FC<SiteHeaderProps> = ({ dark = false }) => {
  const { totalCount, openDrawer } = useCart();
  const { savedIds } = useWishlist();
  const { openSearch, openMobileMenu } = useUI();
  const [openMegaId, setOpenMegaId] = useState<string | null>(null);
  const [isHeaderHidden, setIsHeaderHidden] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const isHome = location.pathname === '/';
    const handleScroll = () => {
      const threshold = isHome ? Math.max(480, window.innerHeight * 0.72) : 40;
      setIsHeaderHidden(window.scrollY > threshold);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  useEffect(() => {
    if (!openMegaId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMegaId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openMegaId]);

  return (
    <header
      onMouseLeave={() => setOpenMegaId(null)}
      className={`sticky top-0 z-[60] h-[74.8px] border-b backdrop-blur-[14px] transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
        isHeaderHidden
          ? '-translate-y-full opacity-0 pointer-events-none'
          : 'translate-y-0 opacity-100'
      } ${
        dark
          ? 'bg-[#250A14]/90 border-white/10 text-[var(--on-dark)]'
          : 'bg-white/75 border-[var(--line)] text-[var(--ink)]'
      }`}
    >
      <div className="container-vb h-full flex items-center justify-between gap-4">
        {/* Left: Mobile Menu Button (<=1024px) + Brand Logo */}
        <div className="flex items-center gap-3 lg:gap-0">
          <button
            type="button"
            onClick={openMobileMenu}
            aria-label="Open menu"
            className={`xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
              dark ? 'hover:bg-white/10 text-[var(--on-dark)]' : 'hover:bg-[var(--tint)] text-[var(--ink)]'
            }`}
          >
            <Menu className="w-5 h-5" strokeWidth={1.6} />
          </button>

          <Link
            to="/"
            aria-label="Vaigai Boutique home"
            className="hidden xl:inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] rounded-lg"
          >
            <VaigaiBrandMark dark={dark} />
          </Link>
        </div>

        {/* Centered Logo for <=1024px (tablet & mobile) */}
        <Link
          to="/"
          aria-label="Vaigai Boutique home"
          className="xl:hidden inline-flex items-center focus:outline-none"
        >
          <VaigaiBrandMark dark={dark} compact />
        </Link>

        {/* Desktop Center Navigation (>1024px / xl) */}
        <nav className="hidden xl:flex items-center gap-0.5 shrink-0" aria-label="Main">
          {MAIN_NAV_ITEMS.map((item) => {
            const isExpanded = openMegaId === item.id;
            const isCurrent = location.pathname === item.to;
            return (
              <div
                key={item.id}
                className="relative shrink-0"
                onMouseEnter={() => setOpenMegaId(item.megaMenu ? item.id : null)}
              >
                <Link
                  to={item.to}
                  onClick={() => setOpenMegaId(null)}
                  aria-expanded={item.megaMenu ? isExpanded : undefined}
                  className={`inline-flex items-center gap-1.5 h-10 px-3 rounded-full text-[13.5px] font-medium whitespace-nowrap transition-colors ${
                    dark
                      ? isCurrent || isExpanded
                        ? 'bg-white/12 text-[var(--on-dark)]'
                        : 'text-[var(--on-dark)]/90 hover:bg-white/10'
                      : isCurrent || isExpanded
                        ? 'bg-[var(--tint)] text-[var(--brand)]'
                        : 'text-[var(--ink)] hover:bg-[var(--tint)]'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span
                      className={`inline-flex items-center h-5 px-2 rounded-full text-[11px] font-semibold tracking-[0.02em] ${
                        dark
                          ? 'bg-[var(--gold)] text-[#250A14]'
                          : 'bg-[var(--brand)] text-[var(--on-dark)]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                  {item.megaMenu && (
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-[180ms] ease-[var(--ease-out)] ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.8}
                    />
                  )}
                </Link>

                {isExpanded && item.megaMenu && (
                  <div className="absolute left-0 top-full pt-2 z-[70]">
                    <div className="vb-mega-panel origin-top-left bg-white/98 backdrop-blur-md border border-[var(--line)] rounded-[20px] shadow-[var(--soft-shadow)] p-6 min-w-[460px] text-[var(--ink)]">
                      <div key={item.id} className="vb-mega-cols grid grid-cols-2 gap-8">
                        {item.megaMenu.map((col) => (
                          <div key={col.heading} className="flex flex-col">
                            <p className="text-[13px] font-semibold text-[var(--brand)] mb-3">
                              {col.heading}
                            </p>
                            <ul className="space-y-2.5">
                              {col.links.map((link) => (
                                <li key={link.label}>
                                  <Link
                                    to={link.to}
                                    onClick={() => setOpenMegaId(null)}
                                    className="flex items-center justify-between text-[14px] text-[var(--ink)] hover:text-[var(--brand)] transition-colors"
                                  >
                                    <span>{link.label}</span>
                                    {typeof link.count === 'number' && (
                                      <span className="text-[12px] text-[var(--soft)] tabular-nums">
                                        {link.count}
                                      </span>
                                    )}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                            {col.cta && (
                              <Link
                                to={col.cta.to}
                                onClick={() => setOpenMegaId(null)}
                                className="mt-5 text-[14px] font-semibold text-[var(--brand)] hover:underline"
                              >
                                {col.cta.label}
                              </Link>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right Actions: Search + Account + Wishlist + Bag */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Desktop Search Pill */}
          <button
            type="button"
            onClick={openSearch}
            className={`hidden xl:inline-flex items-center gap-2 w-[192px] 2xl:w-[216px] h-[42px] px-3.5 rounded-full border text-[13.5px] transition-colors shrink-0 ${
              dark
                ? 'border-white/20 bg-white/5 text-[var(--on-dark)]/75 hover:border-white/35'
                : 'border-[var(--line)] bg-white/80 text-[var(--muted)] hover:border-[var(--brand)]/40'
            }`}
          >
            <Search className="w-4 h-4 shrink-0" strokeWidth={1.6} />
            <span className="truncate">Search sarees, fabrics…</span>
          </button>

          {/* Tablet (1024px) Search Circle */}
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search sarees, fabrics"
            className={`hidden md:inline-flex xl:hidden items-center justify-center w-[42px] h-[42px] rounded-full border transition-colors ${
              dark
                ? 'border-white/20 text-[var(--on-dark)] hover:bg-white/10'
                : 'border-[var(--line)] bg-white/80 text-[var(--ink)] hover:bg-[var(--tint)]'
            }`}
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
          </button>

          <Link
            to="/account"
            aria-label="Account"
            className={`hidden md:inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
              dark ? 'hover:bg-white/10 text-[var(--on-dark)]' : 'hover:bg-[var(--tint)] text-[var(--ink)]'
            }`}
          >
            <User className="w-[19px] h-[19px]" strokeWidth={1.6} />
          </Link>

          <Link
            to="/wishlist"
            aria-label={`Wishlist, ${savedIds.length} saved items`}
            className={`hidden md:inline-flex relative items-center justify-center w-10 h-10 rounded-full transition-colors ${
              dark ? 'hover:bg-white/10 text-[var(--on-dark)]' : 'hover:bg-[var(--tint)] text-[var(--ink)]'
            }`}
          >
            <Heart className="w-[19px] h-[19px]" strokeWidth={1.6} />
            {savedIds.length > 0 && (
              <span
                className={`vb-badge-pop absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full text-[10px] font-bold flex items-center justify-center ${
                  dark ? 'bg-[var(--gold)] text-[#250A14]' : 'bg-[var(--brand)] text-[var(--on-dark)]'
                }`}
              >
                {savedIds.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open bag, ${totalCount} items`}
            className={`relative inline-flex items-center justify-center w-10 h-10 rounded-full press-tactile ${
              dark ? 'hover:bg-white/10 text-[var(--on-dark)]' : 'hover:bg-[var(--tint)] text-[var(--ink)]'
            }`}
          >
            <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.6} />
            {totalCount > 0 && (
              <span
                className={`vb-badge-pop absolute top-0.5 right-0.5 min-w-[18px] h-[18px] px-1 rounded-full text-[11px] font-bold flex items-center justify-center tabular-nums ${
                  dark ? 'bg-[var(--gold)] text-[#250A14]' : 'bg-[var(--brand)] text-[var(--on-dark)]'
                }`}
              >
                {totalCount}
              </span>
            )}
          </button>
        </div>
      </div>

    </header>
  );
};
