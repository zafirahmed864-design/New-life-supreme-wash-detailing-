import React from 'react';
import { Phone, MapPin } from 'lucide-react';
import { BUSINESS, MEDIA, SERVICES } from '../data/business';
import { SafeImage } from './SafeImage';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#0A0A0A] py-20 sm:py-24 lg:py-28 border-t border-[#BFC3C7]/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Photography */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-sm border border-[#BFC3C7]/15 bg-[#14171B]">
              <SafeImage
                src={MEDIA.truckWhite}
                alt="Freshly detailed pearl white American pickup truck inside studio"
                loading="lazy"
                className="h-full w-full object-cover"
                fallbackTitle={BUSINESS.shortName}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/55 via-transparent to-transparent"
              />
            </div>
          </div>

          {/* Concise Grounded Editorial Text */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-[12px] font-semibold tracking-[0.2em] text-[#FF6A00] uppercase">
              Houston, Texas
            </p>
            <h2
              id="about-heading"
              className="font-display mt-2 text-[clamp(2.25rem,4.2vw,3.35rem)] leading-[0.98] tracking-[0.03em] text-[#F5F5F5]"
            >
              ABOUT NEW LIFE SUPREME WASH
            </h2>

            <div className="mt-5 space-y-4 text-[15px] leading-[1.7] text-[#BFC3C7]">
              <p>
                New Life Supreme Wash – Auto Detailing provides dedicated automotive
                detailing and driveway cleaning services in Houston, Texas. Every job
                focuses on careful cleaning, thorough attention to detail, and a clean
                finish across interior and exterior surfaces.
              </p>
              <p>
                Whether you drive a daily sedan, family SUV, or full-size pickup truck,
                our services cover interior detailing, exterior detailing, complete
                vehicle detailing, truck detailing, engine bay cleaning, and driveway
                cleaning.
              </p>
            </div>

            {/* Clean inline service list without pills */}
            <div className="mt-6 border-t border-[#BFC3C7]/14 pt-5">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#F5F5F5] uppercase">
                Services Offered
              </p>
              <p className="mt-2 text-[14px] leading-[1.7] text-[#BFC3C7]">
                {SERVICES.map((s) => s.name).join(' · ')}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[14px]">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 font-semibold text-[#F5F5F5] transition-colors hover:text-[#FF8C32] tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#FF6A00]" aria-hidden="true" />
                {BUSINESS.phoneDisplay}
              </a>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#BFC3C7] transition-colors hover:text-[#F5F5F5]"
              >
                <MapPin className="h-4 w-4 text-[#FF6A00]" aria-hidden="true" />
                {BUSINESS.streetAddress}, {BUSINESS.cityStateZip}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
