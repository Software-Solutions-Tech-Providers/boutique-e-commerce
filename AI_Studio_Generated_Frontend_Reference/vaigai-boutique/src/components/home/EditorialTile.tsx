import React from 'react';
import { Link } from 'react-router-dom';

interface EditorialTileProps {
  title: string;
  countText: string;
  image: string;
  to: string;
  aspectClass?: string;
}

export const EditorialTile: React.FC<EditorialTileProps> = ({
  title,
  countText,
  image,
  to,
  aspectClass = 'aspect-[3/4]',
}) => {
  return (
    <Link
      to={to}
      aria-label={`${title}, ${countText}`}
      className={`group relative block ${aspectClass} rounded-[20px] overflow-hidden bg-[var(--cream)] border border-[var(--soft-line)]`}
    >
      <img
        src={image}
        alt={title}
        loading="lazy"
        className="w-full h-full object-cover object-top pimg-zoom"
      />
      <div className="absolute inset-x-3 bottom-3 rounded-[16px] bg-white/88 backdrop-blur-md px-3.5 sm:px-4 py-2.5 sm:py-3 border border-white/60 shadow-sm flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
        <span className="font-serif-ed text-[18px] sm:text-[22px] font-medium text-[var(--ink)] leading-tight group-hover:text-[var(--brand)] transition-colors">
          {title}
        </span>
        <span className="text-[12px] sm:text-[12.5px] text-[var(--muted)] shrink-0">{countText}</span>
      </div>
    </Link>
  );
};
