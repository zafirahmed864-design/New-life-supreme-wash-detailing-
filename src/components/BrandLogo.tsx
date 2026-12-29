import React from 'react';

interface BrandLogoProps {
  variant?: 'navbar' | 'footer' | 'mark';
  className?: string;
}

/**
 * Original 3D automotive-badge emblem for New Life Supreme Wash.
 * Styled like a sculpted metallic car grille / hood crest with
 * continuous subtle specular light sweep and interactive 3D tilt.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'navbar',
  className = '',
}) => {
  const uid = variant;

  const badgeSvg = (sizeClass: string) => (
    <svg
      viewBox="0 0 80 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={sizeClass}
      aria-hidden="true"
    >
      <defs>
        {/* Brushed titanium metallic outer bezel */}
        <linearGradient id={`carBezel-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="28%" stopColor="#BFC3C7" />
          <stop offset="56%" stopColor="#4F555E" />
          <stop offset="82%" stopColor="#D8DCE0" />
          <stop offset="100%" stopColor="#2B2F35" />
        </linearGradient>

        {/* Deep matte carbon inner face */}
        <linearGradient id={`carCore-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#262B31" />
          <stop offset="50%" stopColor="#0E1013" />
          <stop offset="100%" stopColor="#060708" />
        </linearGradient>

        {/* Sculpted racing-orange wing blade */}
        <linearGradient id={`carOrange-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFA95C" />
          <stop offset="45%" stopColor="#FF6A00" />
          <stop offset="100%" stopColor="#AD3900" />
        </linearGradient>

        {/* Chrome lower airfoil blade */}
        <linearGradient id={`carChrome-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#BFC3C7" />
          <stop offset="100%" stopColor="#656B73" />
        </linearGradient>

        {/* Clip path inside shield for animated glossy sheen sweep */}
        <clipPath id={`carShieldClip-${uid}`}>
          <path d="M12 10L40 4L68 10L74 28L64 46L40 52L16 46L6 28L12 10Z" />
        </clipPath>
      </defs>

      {/* Outer beveled 3D metallic crest */}
      <path
        d="M11 9L40 2L69 9L76 28L65 47L40 54L15 47L4 28L11 9Z"
        fill={`url(#carBezel-${uid})`}
      />

      {/* Inner recessed matte graphite badge face */}
      <path
        d="M14 12L40 6L66 12L72 28L62 44L40 49.5L18 44L8 28L14 12Z"
        fill={`url(#carCore-${uid})`}
        stroke="#0A0A0A"
        strokeWidth="1"
      />

      {/* Top inner metallic rim highlight */}
      <path
        d="M15 12.5L40 6.8L65 12.5"
        stroke="#F5F5F5"
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />

      {/* Original racing-orange aerodynamic wing mark (extruded base + lit face) */}
      <path
        d="M15 34C24 20 38 14 54 16L65 19C52 20 40 25 29 34L15 34Z"
        fill="#6B2600"
        transform="translate(0, 1.5)"
      />
      <path
        d="M15 34C24 20 38 14 54 16L65 19C52 20 40 25 29 34L15 34Z"
        fill={`url(#carOrange-${uid})`}
      />

      {/* Lower titanium chrome motion sweep */}
      <path
        d="M23 40C33 31 46 28 60 30C49 34 38 38 29 43L23 40Z"
        fill="#393E44"
        transform="translate(0, 1.2)"
      />
      <path
        d="M23 40C33 31 46 28 60 30C49 34 38 38 29 43L23 40Z"
        fill={`url(#carChrome-${uid})`}
      />

      {/* Precision crown diamond accent */}
      <path d="M40 10L44 15L36 15L40 10Z" fill="#F5F5F5" />

      {/* Continuous glossy diagonal car-paint sheen */}
      <g clipPath={`url(#carShieldClip-${uid})`}>
        <rect
          x="-28"
          y="-4"
          width="18"
          height="66"
          fill="rgba(255,255,255,0.42)"
          className="animate-badge-sheen"
        />
      </g>
    </svg>
  );

  if (variant === 'mark') {
    return (
      <span className={`brand-logo-3d inline-flex items-center justify-center ${className}`}>
        <span className="brand-logo-3d-inner inline-flex items-center justify-center">
          {badgeSvg('brand-logo-badge h-9 w-auto')}
        </span>
      </span>
    );
  }

  if (variant === 'footer') {
    return (
      <span className={`brand-logo-3d inline-flex items-center select-none ${className}`}>
        <span className="brand-logo-3d-inner inline-flex items-center gap-3.5">
          {badgeSvg('brand-logo-badge h-12 w-auto shrink-0')}
          <span className="flex flex-col leading-none">
            <span
              className="font-display text-[2.1rem] tracking-[0.08em] text-[#F5F5F5] leading-[0.92]"
              style={{
                textShadow: '0 1px 0 #6D737B, 0 2px 0 #2B2F35, 0 5px 12px rgba(0,0,0,0.65)',
              }}
            >
              NEW LIFE
            </span>
            <span className="font-button mt-1 flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.28em] text-[#BFC3C7]">
              <span className="inline-block h-[1.5px] w-3 bg-[#FF6A00]" aria-hidden="true" />
              SUPREME WASH
            </span>
          </span>
        </span>
      </span>
    );
  }

  return (
    <span
      className={`brand-logo-3d inline-flex items-center select-none whitespace-nowrap shrink-0 ${className}`}
    >
      <span className="brand-logo-3d-inner inline-flex items-center gap-2.5 sm:gap-3">
        {badgeSvg('brand-logo-badge h-9 sm:h-10 w-auto shrink-0')}
        <span className="flex flex-col leading-none">
          <span
            className="font-display text-[1.5rem] sm:text-[1.65rem] tracking-[0.08em] text-[#F5F5F5] leading-[0.9]"
            style={{
              textShadow: '0 1px 0 #6D737B, 0 2px 0 #2B2F35, 0 4px 10px rgba(0,0,0,0.7)',
            }}
          >
            NEW LIFE
          </span>
          <span className="font-button mt-[3px] flex items-center gap-1 text-[8.5px] sm:text-[9px] font-semibold tracking-[0.26em] text-[#BFC3C7] leading-none">
            <span className="inline-block h-[1.5px] w-2.5 bg-[#FF6A00]" aria-hidden="true" />
            SUPREME WASH
          </span>
        </span>
      </span>
    </span>
  );
};
