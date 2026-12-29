import React from 'react';

interface DrivewayVisualProps {
  className?: string;
}

/**
 * Custom architectural inline SVG illustrating surface pressure cleaning:
 * weathered concrete on the left contrasted with freshly cleaned surface on the right.
 */
export const DrivewayVisual: React.FC<DrivewayVisualProps> = ({ className = '' }) => {
  return (
    <div
      className={`relative overflow-hidden bg-[#14171A] ${className}`}
      role="img"
      aria-label="Illustrative diagram showing weathered concrete transformed into a clean driveway surface"
    >
      <svg
        viewBox="0 0 640 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full object-cover"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="skyDark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0C0E11" />
            <stop offset="100%" stopColor="#1E2228" />
          </linearGradient>
          <linearGradient id="dirtyConcrete" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2A2C2E" />
            <stop offset="100%" stopColor="#1B1D1F" />
          </linearGradient>
          <linearGradient id="cleanConcrete" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6D737B" />
            <stop offset="100%" stopColor="#43484E" />
          </linearGradient>
          <linearGradient id="sprayBeam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF6A00" stopOpacity="0.9" />
            <stop offset="45%" stopColor="#FF8C32" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F5F5F5" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="orangeHorizon" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FF6A00" stopOpacity="0" />
            <stop offset="50%" stopColor="#FF6A00" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FF6A00" stopOpacity="0" />
          </linearGradient>
          <pattern id="dirtySpeck" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="6" cy="8" r="1.4" fill="#111214" opacity="0.55" />
            <circle cx="22" cy="14" r="1.9" fill="#141517" opacity="0.5" />
            <circle cx="13" cy="26" r="1.6" fill="#0F1012" opacity="0.6" />
            <circle cx="28" cy="27" r="1.1" fill="#3B3A36" opacity="0.4" />
          </pattern>
        </defs>

        {/* Backdrop */}
        <rect width="640" height="480" fill="url(#skyDark)" />

        {/* Architectural garage silhouette */}
        <rect x="70" y="96" width="500" height="106" fill="#15181C" stroke="#2D3238" strokeWidth="1.5" />
        <rect x="132" y="122" width="176" height="80" fill="#0D0F12" stroke="#2A2F36" strokeWidth="1" />
        <line x1="132" y1="142" x2="308" y2="142" stroke="#22262C" strokeWidth="1" />
        <line x1="132" y1="162" x2="308" y2="162" stroke="#22262C" strokeWidth="1" />
        <line x1="132" y1="182" x2="308" y2="182" stroke="#22262C" strokeWidth="1" />
        <rect x="332" y="122" width="176" height="80" fill="#0D0F12" stroke="#2A2F36" strokeWidth="1" />
        <line x1="332" y1="142" x2="508" y2="142" stroke="#22262C" strokeWidth="1" />
        <line x1="332" y1="162" x2="508" y2="162" stroke="#22262C" strokeWidth="1" />
        <line x1="332" y1="182" x2="508" y2="182" stroke="#22262C" strokeWidth="1" />

        {/* Subtle warm architectural strip */}
        <rect x="70" y="200" width="500" height="2" fill="url(#orangeHorizon)" />

        {/* Perspective concrete driveway — weathered left half */}
        <polygon points="104,202 320,202 320,480 0,480" fill="url(#dirtyConcrete)" />
        <polygon points="104,202 320,202 320,480 0,480" fill="url(#dirtySpeck)" />

        {/* Perspective concrete driveway — freshly cleaned right half */}
        <polygon points="320,202 536,202 640,480 320,480" fill="url(#cleanConcrete)" />

        {/* Expansion joints */}
        <line x1="48" y1="312" x2="592" y2="312" stroke="#0A0A0A" strokeOpacity="0.45" strokeWidth="2" />
        <line x1="14" y1="398" x2="626" y2="398" stroke="#0A0A0A" strokeOpacity="0.45" strokeWidth="2.5" />
        <line x1="104" y1="202" x2="0" y2="480" stroke="#0A0A0A" strokeOpacity="0.6" strokeWidth="3" />
        <line x1="536" y1="202" x2="640" y2="480" stroke="#0A0A0A" strokeOpacity="0.6" strokeWidth="3" />

        {/* Clean diagonal sheen reflection on washed side */}
        <polygon points="355,202 440,202 560,480 435,480" fill="#F5F5F5" fillOpacity="0.09" />
        <polygon points="480,202 505,202 618,480 582,480" fill="#F5F5F5" fillOpacity="0.06" />

        {/* High-pressure wand fan arc */}
        <polygon points="320,248 278,398 362,398" fill="url(#sprayBeam)" />
        <line x1="320" y1="202" x2="320" y2="480" stroke="#FF6A00" strokeWidth="2" strokeDasharray="6 4" strokeOpacity="0.85" />

        {/* Nozzle highlight */}
        <rect x="314" y="242" width="12" height="10" rx="2" fill="#FF6A00" />
        <line x1="320" y1="158" x2="320" y2="242" stroke="#BFC3C7" strokeWidth="3" strokeLinecap="round" />

        {/* Mist droplets */}
        <circle cx="294" cy="340" r="2" fill="#F5F5F5" opacity="0.55" />
        <circle cx="348" cy="352" r="2.2" fill="#F5F5F5" opacity="0.65" />
        <circle cx="305" cy="382" r="1.6" fill="#FF8C32" opacity="0.7" />
        <circle cx="335" cy="376" r="1.8" fill="#F5F5F5" opacity="0.6" />
        <circle cx="320" cy="396" r="3" fill="#FF8C32" opacity="0.85" />

        {/* Subtle bottom edge vignette */}
        <rect y="400" width="640" height="80" fill="#0A0A0A" fillOpacity="0.32" />
      </svg>

      {/* Clean unboxed typographic labels */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 flex items-center justify-between px-5 text-[11px] font-semibold tracking-[0.14em] uppercase">
        <span className="text-[#BFC3C7]">Weathered Concrete</span>
        <span className="text-[#F5F5F5]">Cleaned Finish</span>
      </div>
    </div>
  );
};
