import React from 'react';
import { Banknote, PackageCheck, RefreshCw, Scissors, Truck } from 'lucide-react';

const PILLARS = [
  { icon: Banknote, label: 'Cash on delivery across India' },
  { icon: Truck, label: 'Free shipping above ₹1,499' },
  { icon: RefreshCw, label: '7-day size exchange' },
  { icon: PackageCheck, label: 'Ships in 1–2 days from Madurai' },
  { icon: Scissors, label: 'Blouse stitching on request' },
];

export const TrustStrip: React.FC = () => {
  return (
    <section aria-label="Shopping with Vaigai Boutique" className="container-vb mt-4">
      <div className="soft-card px-5 sm:px-7 py-3.5">
        <ul className="flex flex-wrap items-center justify-center lg:justify-between gap-x-6 gap-y-2.5 text-[13.5px] sm:text-[14px] text-[var(--ink)]">
          {PILLARS.map(({ icon: Icon, label }) => (
            <li key={label} className="inline-flex items-center gap-2.5 whitespace-nowrap">
              <Icon className="w-[17px] h-[17px] text-[var(--brand)] shrink-0" strokeWidth={1.6} />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
