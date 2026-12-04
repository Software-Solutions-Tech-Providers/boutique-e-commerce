import React from 'react';
import { PackageCheck, RefreshCw, Scissors, Truck } from 'lucide-react';

const PILLARS = [
  { icon: Truck, label: 'Free shipping above ₹1,499' },
  { icon: RefreshCw, label: '30-day easy returns' },
  { icon: Scissors, label: 'Handcrafted small-batch' },
  { icon: PackageCheck, label: 'Same-day dispatch before 4 PM' },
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
