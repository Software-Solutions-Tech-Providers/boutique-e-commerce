import React from 'react';
import type { OccasionType } from '../../types/storefront';
import { COLOR_SWATCHES, FABRIC_LIST, PRODUCTS } from '../../data/products';

const OCCASIONS: OccasionType[] = ['Wedding', 'Festive', 'Party', 'Everyday'];

export interface FilterPanelProps {
  minPriceCeiling: number;
  maxPriceCeiling: number;
  maxPrice: number;
  onMaxPriceChange: (val: number) => void;
  selectedFabrics: string[];
  onToggleFabric: (fabric: string) => void;
  selectedColors: string[];
  onToggleColor: (color: string) => void;
  selectedOccasions: OccasionType[];
  onToggleOccasion: (occ: OccasionType) => void;
  onClearAll: () => void;
  hasActiveFilters: boolean;
}

export const FilterPanelContent: React.FC<FilterPanelProps> = ({
  minPriceCeiling,
  maxPriceCeiling,
  maxPrice,
  onMaxPriceChange,
  selectedFabrics,
  onToggleFabric,
  selectedColors,
  onToggleColor,
  selectedOccasions,
  onToggleOccasion,
  onClearAll,
  hasActiveFilters,
}) => {
  return (
    <div className="space-y-6">
      {/* Price Range */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-[14px] font-semibold text-[var(--ink)]">Price</h3>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClearAll}
              className="text-[12px] font-medium text-[var(--brand)] hover:underline"
            >
              Clear all
            </button>
          )}
        </div>
        <input
          type="range"
          min={minPriceCeiling}
          max={maxPriceCeiling}
          step={50}
          value={Math.min(maxPriceCeiling, Math.max(minPriceCeiling, maxPrice))}
          onChange={(e) => onMaxPriceChange(Number(e.target.value))}
          aria-label="Maximum price"
          className="w-full accent-[var(--brand)] cursor-pointer"
        />
        <div className="mt-1 flex justify-between text-[13px] text-[var(--muted)] tabular-nums">
          <span>₹{minPriceCeiling.toLocaleString('en-IN')}</span>
          <span className="font-semibold text-[var(--ink)]">
            {maxPrice >= maxPriceCeiling ? 'Any price' : `Up to ₹${maxPrice.toLocaleString('en-IN')}`}
          </span>
        </div>
      </div>

      {/* Fabric */}
      <div className="pt-4 border-t border-[var(--line)]">
        <h3 className="text-[14px] font-semibold text-[var(--ink)] mb-3">Fabric</h3>
        <ul className="space-y-2.5">
          {FABRIC_LIST.map((fabric) => {
            const count = PRODUCTS.filter((p) => p.fabric === fabric).length;
            const checked = selectedFabrics.includes(fabric);
            return (
              <li key={fabric}>
                <label className="flex items-start justify-between gap-2 text-[14px] text-[var(--ink)] cursor-pointer">
                  <span className="inline-flex items-start gap-2.5 min-w-0">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleFabric(fabric)}
                      className="w-4 h-4 mt-0.5 shrink-0 rounded accent-[var(--brand)] cursor-pointer"
                    />
                    <span className="min-w-0 [overflow-wrap:anywhere]">{fabric}</span>
                  </span>
                  <span className="text-[12px] text-[var(--soft)] tabular-nums shrink-0">{count}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Colour Swatches */}
      <div className="pt-4 border-t border-[var(--line)]">
        <h3 className="text-[14px] font-semibold text-[var(--ink)] mb-3">Colour</h3>
        <div className="flex flex-wrap gap-2.5">
          {COLOR_SWATCHES.map((swatch) => {
            const active = selectedColors.includes(swatch.name);
            return (
              <button
                key={swatch.name}
                type="button"
                onClick={() => onToggleColor(swatch.name)}
                aria-label={`Filter by ${swatch.name}`}
                aria-pressed={active}
                title={swatch.name}
                className={`w-8 h-8 rounded-full transition-transform hover:scale-110 p-0.5 border-2 ${
                  active ? 'border-[var(--brand)] scale-110' : 'border-[var(--line)]'
                }`}
              >
                <span
                  className="block w-full h-full rounded-full"
                  style={{ backgroundColor: swatch.hex }}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Occasion */}
      <div className="pt-4 border-t border-[var(--line)]">
        <h3 className="text-[14px] font-semibold text-[var(--ink)] mb-3">Occasion</h3>
        <ul className="space-y-2.5">
          {OCCASIONS.map((occ) => {
            const checked = selectedOccasions.includes(occ);
            return (
              <li key={occ}>
                <label className="flex items-center gap-2.5 text-[14px] text-[var(--ink)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleOccasion(occ)}
                    className="w-4 h-4 rounded accent-[var(--brand)] cursor-pointer"
                  />
                  <span>{occ}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export const FilterSidebar: React.FC<FilterPanelProps> = (props) => {
  return (
    <aside className="hidden lg:block w-[260px] shrink-0">
      <div className="sticky top-[92px] soft-card p-6">
        <h2 className="text-[16px] font-semibold text-[var(--brand)] pb-4 border-b border-[var(--line)] mb-5">
          Filters
        </h2>
        <FilterPanelContent {...props} />
      </div>
    </aside>
  );
};
