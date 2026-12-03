import React, { useId } from 'react';

interface VaigaiBrandMarkProps {
  dark?: boolean;
  compact?: boolean;
}

/**
 * Iconic Vaigai Boutique temple-arch emblem:
 * A deep velvet-plum Madurai gopuram arch framing a flowing Vaigai river "V" drape
 * rendered in antique temple zari gold.
 */
export const VaigaiBrandMark: React.FC<VaigaiBrandMarkProps> = ({
  dark = false,
  compact = false,
}) => {
  const uid = useId().replace(/:/g, '');
  const gradId = `${dark ? 'vaigaiGoldDark' : 'vaigaiGoldLight'}-${uid}`;

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={compact ? 32 : 36}
        height={compact ? 38 : 42}
        viewBox="0 0 36 42"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id={gradId} x1="4" y1="4" x2="32" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9A6F26" />
            <stop offset="45%" stopColor="#E1BC66" />
            <stop offset="75%" stopColor="#B88730" />
            <stop offset="100%" stopColor="#DFBA63" />
          </linearGradient>
        </defs>

        {/* Temple Arch Crest */}
        <path
          d="M3 40V18C3 8.8 9.6 2 18 2C26.4 2 33 8.8 33 18V40H3Z"
          fill={dark ? '#38101E' : '#250A14'}
          stroke={`url(#${gradId})`}
          strokeWidth="1.2"
        />
        {/* Inner filigree arch hairline */}
        <path
          d="M6.2 37.5V18.2C6.2 10.6 11.4 5.2 18 5.2C24.6 5.2 29.8 10.6 29.8 18.2V37.5"
          stroke={`url(#${gradId})`}
          strokeOpacity="0.4"
          strokeWidth="0.7"
        />
        {/* Crown lotus bindu */}
        <circle cx="18" cy="10.2" r="1.45" fill={`url(#${gradId})`} />

        {/* Flowing Vaigai River Silk-Drape "V" Monogram */}
        <path
          d="M10.5 15.2C12.2 19.6 15.1 27.2 18 32.8C20.9 27.2 23.8 19.6 25.5 15.2"
          stroke={`url(#${gradId})`}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.2 14.8C14.8 19.5 16.4 24.4 18 28.4C20.2 23.4 22.8 18.8 25.5 15.2"
          stroke={`url(#${gradId})`}
          strokeWidth="1.15"
          strokeOpacity="0.85"
          strokeLinecap="round"
        />
        {/* River wave accent beneath V */}
        <path
          d="M10.8 34.8C13.2 33.4 15.4 33.4 18 34.8C20.6 36.2 22.8 36.2 25.2 34.8"
          stroke={`url(#${gradId})`}
          strokeWidth="1.05"
          strokeLinecap="round"
          strokeOpacity="0.78"
        />
      </svg>

      <span className="flex flex-col items-center leading-none">
        <span
          className={`font-display font-medium tracking-[0.22em] ${
            compact ? 'text-[17px]' : 'text-[19px]'
          } ${dark ? 'vaigai-wordmark-dark' : 'vaigai-wordmark'}`}
        >
          VAIGAI
        </span>
        <span
          className={`mt-1 font-display text-[9px] font-medium tracking-[0.36em] ${
            dark ? 'text-[#DFBA63]/85' : 'text-[#865E1D]/85'
          }`}
        >
          BOUTIQUE
        </span>
      </span>
    </span>
  );
};
