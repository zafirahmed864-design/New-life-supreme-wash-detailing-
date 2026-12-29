import React from 'react';
import { Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';

export const FloatingCallButton: React.FC = () => {
  return (
    <a
      href={BUSINESS.phoneHref}
      aria-label={`Call ${BUSINESS.name} at ${BUSINESS.phoneDisplay}`}
      className="font-button fixed bottom-5 right-5 z-40 inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-[#0A0A0A]/40 bg-[#FF6A00] px-5 py-3 text-[12px] font-semibold tracking-[0.1em] text-[#0A0A0A] shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-all duration-200 hover:bg-[#FF8C32] hover:scale-[1.03] focus-visible:outline-[#F5F5F5]"
    >
      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="whitespace-nowrap">CALL NOW</span>
    </a>
  );
};
