import React from 'react';
import { Phone, ArrowDownRight, Star, MapPin } from 'lucide-react';
import { BUSINESS, MEDIA } from '../data/business';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onBookClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookClick }) => {
  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative flex min-h-[92vh] sm:min-h-screen w-full items-end overflow-hidden bg-[#0A0A0A] pt-28 pb-14 sm:pb-20 lg:pb-24"
    >
      {/* Full-bleed background photography */}
      <div className="absolute inset-0">
        <SafeImage
          src={MEDIA.heroStudio}
          alt="Glossy black pickup truck inside a dark detailing showroom"
          loading="eager"
          decoding="sync"
          className="h-full w-full object-cover object-[58%_52%] sm:object-center"
          fallbackTitle="New Life Supreme Wash"
        />
        {/* Measured scrims for high-contrast WCAG AA typography over photography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/58 to-[#0A0A0A]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/92 via-[#0A0A0A]/58 to-transparent"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Unboxed inline metadata line (zero pill boxes) */}
          <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] font-medium text-[#BFC3C7]">
            <span className="inline-flex items-center gap-1.5 text-[#F5F5F5]">
              <Star
                className="h-4 w-4 fill-[#FF6A00] text-[#FF6A00]"
                aria-hidden="true"
              />
              <span className="tabular-nums font-semibold">{BUSINESS.rating}</span>
              <span className="text-[#BFC3C7]">Google Rating</span>
            </span>
            <span aria-hidden="true" className="text-[#BFC3C7]/45">
              ·
            </span>
            <span className="tabular-nums text-[#F5F5F5]">
              {BUSINESS.reviewCount} Reviews
            </span>
            <span aria-hidden="true" className="text-[#BFC3C7]/45">
              ·
            </span>
            <span className="inline-flex items-center gap-1 text-[#BFC3C7]">
              <MapPin className="h-3.5 w-3.5 text-[#FF6A00]" aria-hidden="true" />
              Houston, Texas
            </span>
          </div>

          {/* Primary Display Headline */}
          <h1 className="font-display text-[clamp(2.75rem,7.2vw,5.75rem)] leading-[0.94] tracking-[0.025em] text-[#F5F5F5]">
            YOUR CAR. OUR PASSION.{' '}
            <span className="text-[#FF6A00]">EVERY DETAIL</span> MATTERS.
          </h1>

          {/* Supporting Copy */}
          <p className="mt-5 max-w-2xl text-[16px] sm:text-[18px] leading-[1.6] text-[#BFC3C7]">
            Professional Auto Detailing. Exceptional Care. A Finish Worth Admiring.
          </p>

          {/* Actions */}
          <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
            <button
              type="button"
              onClick={onBookClick}
              className="font-button inline-flex min-h-[52px] items-center justify-center gap-2 rounded-sm bg-[#FF6A00] px-7 py-3.5 text-[13px] font-semibold tracking-[0.11em] text-[#0A0A0A] transition-colors duration-200 hover:bg-[#FF8C32] whitespace-nowrap cursor-pointer"
            >
              <span>BOOK YOUR DETAIL</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={BUSINESS.phoneHref}
              className="font-button inline-flex min-h-[52px] items-center justify-center gap-2 rounded-sm border border-[#BFC3C7]/35 bg-[#0A0A0A]/45 px-7 py-3.5 text-[13px] font-semibold tracking-[0.11em] text-[#F5F5F5] backdrop-blur-sm transition-colors duration-200 hover:border-[#FF6A00] hover:text-[#FF8C32] whitespace-nowrap"
            >
              <Phone className="h-4 w-4 text-[#FF6A00]" aria-hidden="true" />
              <span>CALL NOW</span>
            </a>
          </div>

          {/* Quiet Business Identity Footer Strip inside Hero */}
          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#BFC3C7]/18 pt-5 text-[12px] tracking-[0.04em] text-[#BFC3C7]">
            <span className="text-[#F5F5F5] font-medium">{BUSINESS.name}</span>
            <span>{BUSINESS.streetAddress}, {BUSINESS.cityStateZip}</span>
            <a
              href={BUSINESS.phoneHref}
              className="tabular-nums text-[#BFC3C7] transition-colors hover:text-[#FF8C32]"
            >
              {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
