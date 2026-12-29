import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/business';
import { SafeImage } from './SafeImage';
import { DrivewayVisual } from './DrivewayVisual';

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#0A0A0A] py-20 sm:py-24 lg:py-28 border-t border-[#BFC3C7]/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-[12px] font-semibold tracking-[0.2em] text-[#FF6A00] uppercase">
            Our Services
          </p>
          <h2
            id="services-heading"
            className="font-display mt-2 text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[0.98] tracking-[0.03em] text-[#F5F5F5]"
          >
            PROFESSIONAL DETAILING. EXCEPTIONAL RESULTS.
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#BFC3C7]">
            Dedicated automotive detailing and surface cleaning tailored to keep your
            vehicle and property looking sharp. Contact us directly for scheduling and
            service quotes.
          </p>
        </div>

        {/* 6 Consistent Service Sections */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-sm border border-[#BFC3C7]/14 bg-[#121519] transition-colors duration-200 hover:border-[#FF6A00]/55"
            >
              {/* Visual */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#181C21]">
                {service.isDrivewayVisual ? (
                  <DrivewayVisual className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]" />
                ) : (
                  <SafeImage
                    src={service.image || ''}
                    alt={service.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    style={{ objectPosition: service.objectPosition || 'center center' }}
                    fallbackTitle={service.name}
                  />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121519]/75 via-transparent to-transparent"
                />
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="tabular-nums text-[12px] font-semibold tracking-[0.14em] text-[#FF6A00]">
                    {service.number}.
                  </p>
                  <h3 className="font-display mt-1.5 text-[1.95rem] leading-[1.02] tracking-[0.03em] text-[#F5F5F5]">
                    {service.name}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.55] text-[#F5F5F5]/90">
                    {service.description}
                  </p>
                  <p className="mt-2 text-[13px] leading-[1.5] text-[#BFC3C7]">
                    {service.focus}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#BFC3C7]/12 pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.name)}
                    className="font-button inline-flex min-h-[44px] w-full items-center justify-between rounded-sm border border-[#BFC3C7]/25 bg-transparent px-4 py-2.5 text-[12px] font-semibold tracking-[0.1em] text-[#F5F5F5] transition-colors duration-200 hover:border-[#FF6A00] hover:bg-[#FF6A00] hover:text-[#0A0A0A] cursor-pointer"
                  >
                    <span>BOOK NOW</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
