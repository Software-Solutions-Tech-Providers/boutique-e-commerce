import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Share2 } from 'lucide-react';
import { FOOTER_COLUMNS, POPULAR_SEARCHES } from '../../data/navigation';
import { useUI } from '../../context/UIContext';
import { VaigaiBrandMark } from './VaigaiBrandMark';

const PAYMENT_BADGES = ['UPI', 'Visa', 'Mastercard', 'RuPay', 'Net banking', 'COD'];

export const SiteFooter: React.FC = () => {
  const [contactInput, setContactInput] = useState('');
  const { openSizeGuide, showToast } = useUI();

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = contactInput.trim();
    if (!trimmed) {
      showToast('Add your WhatsApp number or email first', 'error');
      return;
    }
    showToast('Welcome to Vaigai Boutique — use VAIGAI10 for 10% off!', 'success');
    setContactInput('');
  };

  return (
    <footer className="mt-16 pb-20 md:pb-8">
      <div className="container-vb">
        <div className="soft-card rounded-[28px] p-6 sm:p-10 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Brand + Newsletter + Madurai/Chennai Addresses */}
            <div className="lg:col-span-5 space-y-5">
              <Link to="/" className="inline-block">
                <VaigaiBrandMark />
              </Link>
              <p className="font-serif-ed italic text-[18px] text-[var(--muted)]">
                Madurai Looms. Timeless Grace.
              </p>
              <p className="font-serif-ed text-[24px] leading-[1.25] text-[var(--ink)] max-w-sm">
                New weaves first, and 10% off your first order.
              </p>

              <form
                onSubmit={handleJoin}
                className="flex items-center max-w-md rounded-full border border-[var(--line)] bg-white p-1.5 shadow-sm"
              >
                <input
                  id="footer-newsletter"
                  name="contact"
                  type="text"
                  value={contactInput}
                  onChange={(e) => setContactInput(e.target.value)}
                  placeholder="WhatsApp number or email"
                  aria-label="WhatsApp number or email"
                  className="flex-1 min-w-0 bg-transparent px-4 text-[14px] text-[var(--ink)] placeholder:text-[var(--soft)] focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-10 px-6 rounded-full bg-[var(--brand)] text-[var(--on-dark)] text-[14px] font-semibold hover:bg-[var(--brand-hover)] transition-colors shrink-0"
                >
                  Join
                </button>
              </form>

              <div className="text-[13px] leading-[1.6] text-[var(--muted)] space-y-1">
                <p>Flagship Loom Studio: No. 42, West Masi Street, Madurai — 625001, Tamil Nadu</p>
                <p>Dispatch &amp; Returns: No. 18, Valluvar Salai, Ramapuram, Chennai — 600089, Tamil Nadu</p>
                <p>Monday to Saturday, 10 AM to 7 PM IST</p>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Vaigai Boutique on Instagram"
                  className="w-10 h-10 rounded-full border border-[var(--line)] bg-white flex items-center justify-center text-[var(--ink)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Share Vaigai Boutique"
                  className="w-10 h-10 rounded-full border border-[var(--line)] bg-white flex items-center justify-center text-[var(--ink)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors"
                >
                  <Share2 className="w-4 h-4" strokeWidth={1.6} />
                </a>
                <a
                  href="https://wa.me/918124536947"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Chat on WhatsApp"
                  className="w-10 h-10 rounded-full border border-[var(--line)] bg-white flex items-center justify-center text-[var(--ink)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
                </a>
              </div>
            </div>

            {/* Right 3 Link Columns (kept 3-col even on mobile like reference) */}
            <div className="lg:col-span-7 grid grid-cols-3 gap-4 sm:gap-8">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.title}>
                  <h4 className="text-[14px] font-semibold text-[var(--brand)] mb-3.5">
                    {col.title}
                  </h4>
                  <ul className="space-y-2.5 text-[14px] text-[var(--ink)]">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        {link.to === '#size-guide' ? (
                          <button
                            type="button"
                            onClick={openSizeGuide}
                            className="text-left hover:text-[var(--brand)] transition-colors"
                          >
                            {link.label}
                          </button>
                        ) : (
                          <Link
                            to={link.to}
                            className="hover:text-[var(--brand)] transition-colors"
                          >
                            {link.label}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Popular Searches Pills */}
          <div className="mt-10 pt-8 border-t border-[var(--line)]">
            <h4 className="text-[14px] font-semibold text-[var(--brand)] mb-3.5">
              Popular searches
            </h4>
            <div className="flex flex-wrap gap-2">
              {POPULAR_SEARCHES.map((tag) => (
                <Link
                  key={tag.label}
                  to={tag.to}
                  className="inline-flex items-center h-9 px-4 rounded-full border border-[var(--line)] bg-white/80 text-[13px] text-[var(--ink)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors"
                >
                  {tag.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Payment Badges */}
        <div className="mt-5 px-2 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[var(--muted)]">
          <p className="text-center sm:text-left">
            © 2026 Vaigai Boutique · Madurai &amp; Chennai, Tamil Nadu · +91 81245 36947 ·{' '}
            <a
              href="mailto:care@vaigaiboutique.com"
              className="underline decoration-[var(--line)] hover:text-[var(--brand)]"
            >
              care@vaigaiboutique.com
            </a>
          </p>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {PAYMENT_BADGES.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center h-7 px-2.5 rounded-full border border-[var(--line)] bg-white text-[11px] font-medium text-[var(--ink)]"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
