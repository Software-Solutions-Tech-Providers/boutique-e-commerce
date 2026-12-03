import React from 'react';
import { useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';

export const WhatsAppFab: React.FC = () => {
  const location = useLocation();
  const isMobileStickyContext =
    location.pathname.startsWith('/product/') || location.pathname !== '/checkout';

  // Fixes reference overlap bug where WhatsApp FAB overlapped PDP quantity + button & bottom bar on mobile
  const bottomPositionClass = location.pathname.startsWith('/product/')
    ? 'bottom-[92px] md:bottom-5'
    : isMobileStickyContext
      ? 'bottom-[74px] md:bottom-5'
      : 'bottom-5';

  if (location.pathname === '/checkout') {
    return null;
  }

  return (
    <a
      href={`https://wa.me/918124536947?text=${encodeURIComponent(
        `Hi Vaigai Boutique, I have a question about this page: ${location.pathname}`,
      )}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className={`fixed right-4 md:right-5 ${bottomPositionClass} z-[45] w-14 h-14 rounded-full bg-[var(--brand)] text-[var(--on-dark)] flex items-center justify-center shadow-[var(--fab-shadow)] hover:bg-[var(--brand-hover)] hover-scale-sm press-tactile`}
    >
      <MessageCircle className="w-6 h-6" strokeWidth={1.8} />
    </a>
  );
};
