import React, { useState } from 'react';
import { Car } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  style,
  loading = 'lazy',
  decoding = 'async',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#181B1F] text-[#BFC3C7] p-6 text-center ${className}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#BFC3C7]/20 bg-[#24282D]">
          <Car className="h-6 w-6 text-[#FF6A00]" aria-hidden="true" />
        </div>
        <span className="font-display text-lg tracking-wider text-[#F5F5F5]">
          {fallbackTitle || 'New Life Supreme Wash'}
        </span>
        <span className="mt-1 text-xs text-[#BFC3C7]">
          Studio image preview unavailable
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      style={style}
    />
  );
};
