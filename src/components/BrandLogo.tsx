import React from 'react';
import { brandConfig } from '../config/brandConfig';

interface BrandLogoProps {
  variant?: 'navy' | 'ivory';
  showTagline?: boolean;
  compact?: boolean;
  className?: string;
}

/**
 * Faithful visual representation of the Manthan Minds brand emblem and typography:
 * - Deep navy blue (#202F49) & warm ivory (#EBE5D9) identity
 * - Circular & geometric framing
 * - Prominent serif letter M integrated with human profile & neural circuitry symbolism
 * - Widely spaced serif wordmark
 * Note: If an official external logo file is configured in brandConfig.logoAssetUrl, it renders directly without alteration.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'navy',
  showTagline = false,
  compact = false,
  className = '',
}) => {
  if (brandConfig.logoAssetUrl) {
    return (
      <div className={`inline-flex items-center gap-3 shrink-0 ${className}`}>
        <img
          src={brandConfig.logoAssetUrl}
          alt={`${brandConfig.brandName} — ${brandConfig.tagline}`}
          className="h-9 w-auto object-contain"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  const isIvory = variant === 'ivory';
  const primaryHex = isIvory ? '#EBE5D9' : '#202F49';
  const badgeBg = isIvory ? '#EBE5D9' : '#202F49';
  const badgeFg = isIvory ? '#101B2D' : '#EBE5D9';
  const accentHex = '#C1AB87';

  return (
    <div className={`inline-flex items-center gap-3.5 shrink-0 select-none ${className}`}>
      {/* Emblem: Circular geometric frame, serif M, subtle face silhouette & neural node arc */}
      <svg
        width={compact ? 36 : 44}
        height={compact ? 36 : 44}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer architectural medallion */}
        <circle cx="32" cy="32" r="30.5" fill={badgeBg} />
        <circle
          cx="32"
          cy="32"
          r="27"
          stroke={badgeFg}
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <circle
          cx="32"
          cy="32"
          r="24.5"
          stroke={accentHex}
          strokeOpacity="0.4"
          strokeWidth="0.75"
          strokeDasharray="2.5 3"
        />

        {/* Subtle human brow / profile curve integrated along the upper-right arc */}
        <path
          d="M36 15.5C42.8 17.2 46.8 22.8 46.4 29.2C46.2 31.8 47.4 33.4 48.2 35.1C48.7 36.2 47.7 37.2 46.4 37.6C45.6 37.9 45.2 39.2 44.6 41.2C43.9 43.4 41.9 45 39.2 45.3"
          stroke={accentHex}
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeOpacity="0.82"
        />

        {/* Neural circuitry filaments & nodes crowning the M */}
        <path
          d="M21 21.5L27 17.5L32 19.5L37.5 16.5"
          stroke={badgeFg}
          strokeWidth="1"
          strokeOpacity="0.75"
        />
        <circle cx="21" cy="21.5" r="1.6" fill={accentHex} />
        <circle cx="27" cy="17.5" r="1.5" fill={badgeFg} />
        <circle cx="32" cy="19.5" r="1.7" fill={accentHex} />
        <circle cx="37.5" cy="16.5" r="1.5" fill={badgeFg} />

        {/* Prominent Serif M */}
        <path
          d="M17.5 45V24.5H21.2L32 37.4L42.8 24.5H46.5V45"
          stroke={badgeFg}
          strokeWidth="2.8"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Serif feet */}
        <path
          d="M14.8 45H20.5M43.5 45H49.2M15.2 24.5H20.8M43.2 24.5H48.8"
          stroke={badgeFg}
          strokeWidth="1.75"
          strokeLinecap="square"
        />
      </svg>

      {/* Widely spaced serif wordmark */}
      <div className="flex flex-col leading-none">
        <span
          className="font-serif font-semibold tracking-[0.18em] uppercase whitespace-nowrap"
          style={{
            color: primaryHex,
            fontSize: compact ? '0.95rem' : '1.125rem',
          }}
        >
          {brandConfig.brandName}
        </span>
        {showTagline && (
          <span
            className="mt-1.5 text-[11px] font-sans tracking-[0.22em] uppercase whitespace-nowrap"
            style={{ color: isIvory ? 'rgba(235, 229, 217, 0.72)' : '#55657A' }}
          >
            {brandConfig.tagline}
          </span>
        )}
      </div>
    </div>
  );
};
