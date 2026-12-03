import React, { useRef } from 'react';
import { Play } from 'lucide-react';
import { REELS } from '../../data/reels';
import { useUI } from '../../context/UIContext';
import { SectionHeader } from './SectionHeader';

interface WatchAndBuyStripProps {
  compact?: boolean;
}

export const WatchAndBuyStrip: React.FC<WatchAndBuyStripProps> = ({ compact = false }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const { openReel } = useUI();

  const scrollTrack = (dir: -1 | 1) => {
    trackRef.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <section className={compact ? 'mt-8 mb-8' : 'container-vb mt-16'}>
      <SectionHeader
        title="Watch and buy"
        subtitle="Straight from our Madurai & Chennai lookbook. Tap a reel to explore the drape."
        onPrev={() => scrollTrack(-1)}
        onNext={() => scrollTrack(1)}
      />

      <div
        ref={trackRef}
        className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth pb-2"
      >
        {REELS.map((reel, idx) => (
          <button
            key={reel.id}
            type="button"
            onClick={() => openReel(idx)}
            aria-label={`Play reel: ${reel.title}`}
            className="group w-[180px] sm:w-[210px] shrink-0 text-left focus:outline-none press-tactile"
          >
            <div className="relative aspect-[9/16] rounded-[18px] overflow-hidden bg-[var(--wine)] border border-[var(--soft-line)]">
              <img
                src={reel.thumbnail}
                alt={reel.title}
                loading="lazy"
                className="w-full h-full object-cover object-top pimg-zoom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#250A14]/70 via-transparent to-[#250A14]/25" />

              <span className="absolute top-3 left-3 w-8 h-8 rounded-full bg-white/90 text-[var(--brand)] flex items-center justify-center shadow-sm hover-scale-sm">
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              </span>

              <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-black/45 text-white text-[11px] font-medium tabular-nums">
                {reel.duration}
              </span>

              <div className="absolute bottom-3 inset-x-3 text-white">
                <span className="inline-block px-2 py-0.5 rounded-full bg-[var(--gold)] text-[#250A14] text-[10.5px] font-semibold mb-1.5">
                  {reel.fabricTag}
                </span>
                <p className="text-[12.5px] leading-snug line-clamp-2 font-medium">
                  {reel.title}
                </p>
              </div>
            </div>
            <p className="mt-2 text-[13px] text-[var(--muted)] line-clamp-2 leading-snug">
              {reel.caption}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
};
