import React, { useState } from 'react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  compact?: boolean;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  loading,
  compact = false,
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt || 'Vaigai Boutique weave'}
        className={`w-full h-full bg-[var(--cream)] flex flex-col items-center justify-center text-center select-none p-2 ${className}`}
      >
        <span
          className={`font-display font-medium tracking-[0.18em] text-[var(--gold)] ${
            compact ? 'text-[13px]' : 'text-[20px]'
          }`}
        >
          V
        </span>
        {!compact && (
          <span className="mt-1 text-[10px] tracking-[0.2em] uppercase text-[var(--muted)]">
            Vaigai
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
