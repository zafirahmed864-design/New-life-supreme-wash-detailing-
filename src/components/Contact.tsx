import React from 'react';
import { ExternalLink, MapPin, Phone, Star } from 'lucide-react';
import { BUSINESS } from '../data/business';

export const Contact: React.FC = () => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#0E1013] py-20 sm:py-24 lg:py-28 border-t border-[#BFC3C7]/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Contact Details */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.2em] text-[#FF6A00] uppercase">
                Location &amp; Contact
              </p>
              <h2
                id="contact-heading"
                className="font-display mt-2 text-[clamp(2.25rem,4vw,3.35rem)] leading-[0.98] tracking-[0.03em] text-[#F5F5F5]"
              >
                {BUSINESS.name}
              </h2>

              <div className="mt-8 space-y-6 border-t border-[#BFC3C7]/14 pt-6">
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#BFC3C7]/16 bg-[#14171B]">
                    <MapPin className="h-5 w-5 text-[#FF6A00]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#BFC3C7] uppercase">
                      Address
                    </p>
                    <address className="mt-1 not-italic text-[16px] leading-[1.55] text-[#F5F5F5]">
                      {BUSINESS.streetAddress}
                      <br />
                      {BUSINESS.cityStateZip}, {BUSINESS.country}
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#BFC3C7]/16 bg-[#14171B]">
                    <Phone className="h-5 w-5 text-[#FF6A00]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#BFC3C7] uppercase">
                      Phone
                    </p>
                    <a
                      href={BUSINESS.phoneHref}
                      className="mt-1 block text-[18px] font-semibold text-[#F5F5F5] transition-colors hover:text-[#FF8C32] tabular-nums"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#BFC3C7]/16 bg-[#14171B]">
                    <Star
                      className="h-5 w-5 fill-[#FF6A00] text-[#FF6A00]"
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#BFC3C7] uppercase">
                      Google Rating
                    </p>
                    <p className="mt-1 text-[16px] text-[#F5F5F5] tabular-nums">
                      {BUSINESS.rating} Stars · {BUSINESS.reviewCount} Reviews
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={BUSINESS.phoneHref}
                className="font-button inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#FF6A00] px-5 py-3 text-[12px] font-semibold tracking-[0.1em] text-[#0A0A0A] transition-colors hover:bg-[#FF8C32]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>CALL NOW</span>
              </a>

              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-button inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-sm border border-[#BFC3C7]/30 px-5 py-3 text-[12px] font-semibold tracking-[0.1em] text-[#F5F5F5] transition-colors hover:border-[#FF6A00] hover:text-[#FF8C32]"
              >
                <span>GET DIRECTIONS</span>
                <ExternalLink className="h-4 w-4 text-[#FF6A00]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Standard Google Maps Iframe Embed (No API Key Required) */}
          <div className="lg:col-span-7">
            <div className="flex h-full min-h-[340px] flex-col overflow-hidden rounded-sm border border-[#BFC3C7]/16 bg-[#14171B]">
              <iframe
                title={`Map location for ${BUSINESS.name}`}
                src={BUSINESS.mapsEmbedUrl}
                className="h-full min-h-[340px] w-full flex-1 border-0 grayscale-[35%] contrast-[1.05]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#BFC3C7]/14 bg-[#121519] px-4 py-3 text-[12px] text-[#BFC3C7]">
                <span>{BUSINESS.address}</span>
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#FF8C32] hover:underline"
                >
                  Open in Google Maps
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
