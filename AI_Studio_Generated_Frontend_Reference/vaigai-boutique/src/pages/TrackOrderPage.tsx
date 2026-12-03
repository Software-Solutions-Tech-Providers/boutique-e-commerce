import React, { useState } from 'react';
import { PackageSearch } from 'lucide-react';
import { useUI } from '../context/UIContext';

export const TrackOrderPage: React.FC = () => {
  const [orderNumber, setOrderNumber] = useState('');
  const [mobile, setMobile] = useState('');
  const [statusResult, setStatusResult] = useState<string | null>(null);
  const { showToast } = useUI();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedOrder = orderNumber.trim().toUpperCase();
    if (trimmedOrder.startsWith('VGB-')) {
      setStatusResult(
        `Order ${trimmedOrder}: Quality-checked at Madurai Studio and queued for dispatch.`,
      );
    } else {
      setStatusResult(null);
      showToast('No matching order found. Check your order number (e.g. VGB-102400).', 'error');
    }
  };

  return (
    <div className="container-vb py-14 max-w-lg">
      <div className="soft-card p-6 sm:p-9 bg-white space-y-5">
        <div className="flex items-center gap-3 text-[var(--brand)]">
          <PackageSearch className="w-6 h-6" strokeWidth={1.6} />
          <h1 className="font-serif-ed text-[34px] font-medium text-[var(--ink)]">Track your order</h1>
        </div>
        <p className="text-[14.5px] text-[var(--muted)]">
          Enter the order number from your SMS or email along with your mobile number.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="track-order" className="block text-[13px] font-medium mb-1">
              Order number
            </label>
            <input
              id="track-order"
              required
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              placeholder="e.g. VGB-102400"
              className="w-full h-11 px-4 rounded-full border border-[var(--line)] text-[14px] focus:outline-none focus:border-[var(--brand)]"
            />
          </div>
          <div>
            <label htmlFor="track-mobile" className="block text-[13px] font-medium mb-1">
              Mobile number
            </label>
            <input
              id="track-mobile"
              required
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="10-digit mobile number"
              className="w-full h-11 px-4 rounded-full border border-[var(--line)] text-[14px] focus:outline-none focus:border-[var(--brand)]"
            />
          </div>
          <button
            type="submit"
            className="w-full h-12 rounded-full bg-[var(--brand)] text-[var(--on-dark)] text-[15px] font-semibold hover:bg-[var(--brand-hover)] transition-colors"
          >
            Track order
          </button>
        </form>

        {statusResult && (
          <div className="p-4 rounded-[16px] bg-[var(--tint)] border border-[var(--tint-line)] text-[14px] text-[var(--ink)]">
            {statusResult}
          </div>
        )}
      </div>
    </div>
  );
};
