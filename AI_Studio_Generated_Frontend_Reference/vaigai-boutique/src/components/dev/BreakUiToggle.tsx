import React from 'react';
import {
  ACTIVE_DATA_MODE,
  DATA_FIXTURE_MODES,
  type DataFixtureMode,
} from '../../data/products';

export const BreakUiToggle: React.FC = () => {
  if (!import.meta.env.DEV) {
    return null;
  }

  const handleSelect = (mode: DataFixtureMode) => {
    if (mode === ACTIVE_DATA_MODE) return;
    const url = new URL(window.location.href);
    if (mode === 'demo') {
      url.searchParams.delete('data');
    } else {
      url.searchParams.set('data', mode);
    }
    window.location.assign(url.toString());
  };

  return (
    <div
      data-testid="break-ui-toggle"
      role="group"
      aria-label="Break UI data fixture toggle"
      style={{ fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}
      className="fixed bottom-[68px] md:bottom-3 left-1/2 -translate-x-1/2 z-[120] max-w-[calc(100vw-16px)] overflow-x-auto no-scrollbar rounded-full bg-neutral-200/95 border border-neutral-300/90 p-1 shadow-md backdrop-blur-sm"
    >
      <div className="flex items-center gap-0.5 whitespace-nowrap">
        {DATA_FIXTURE_MODES.map((option) => {
          const isActive = ACTIVE_DATA_MODE === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => handleSelect(option.id)}
              aria-pressed={isActive}
              className={`h-7 px-2.5 rounded-full text-[12px] font-medium cursor-pointer select-none ${
                isActive
                  ? 'bg-white text-neutral-950 shadow-sm'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
