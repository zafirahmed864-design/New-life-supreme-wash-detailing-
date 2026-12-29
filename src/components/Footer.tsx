import React from 'react';
import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { BUSINESS, NAV_ITEMS, SERVICES } from '../data/business';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onSelectService: (serviceName: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectService }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#070809] border-t border-[#BFC3C7]/14 text-[#BFC3C7]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" aria-label={`${BUSINESS.name} Home`}>
              <BrandLogo variant="footer" />
            </a>
            <p className="mt-4 max-w-sm text-[14px] leading-[1.65] text-[#BFC3C7]">
              {BUSINESS.name}. Professional auto detailing and driveway cleaning in
              Houston, Texas.
            </p>
            <div className="mt-5 space-y-2.5 text-[14px]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6A00]" aria-hidden="true" />
                <span>{BUSINESS.address}</span>
              </p>
              <p>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2.5 font-medium text-[#F5F5F5] transition-colors hover:text-[#FF8C32] tabular-nums"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#FF6A00]" aria-hidden="true" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
              </p>
              <p>
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#BFC3C7] transition-colors hover:text-[#FF8C32]"
                >
                  <span>View on Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3">
            <h3 className="font-button text-[11px] font-semibold tracking-[0.18em] text-[#F5F5F5] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-[#FF8C32]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#booking" className="transition-colors hover:text-[#FF8C32]">
                  Book Now
                </a>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-5">
            <h3 className="font-button text-[11px] font-semibold tracking-[0.18em] text-[#F5F5F5] uppercase">
              Services
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-[14px]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.name)}
                    className="text-left transition-colors hover:text-[#FF8C32] cursor-pointer"
                  >
                    {service.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Line */}
        <div className="mt-12 flex flex-col gap-3 border-t border-[#BFC3C7]/12 pt-6 text-[12px] text-[#BFC3C7]/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {BUSINESS.name}. All rights reserved.
          </p>
          <p>Houston, Texas · 5.0 Google Rating · 350 Reviews</p>
        </div>
      </div>
    </footer>
  );
};
