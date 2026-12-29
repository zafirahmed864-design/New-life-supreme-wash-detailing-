import React from 'react';
import { Award, Car, Eye, Layers, ShieldCheck } from 'lucide-react';
import { WHY_CHOOSE_ITEMS, type WhyChooseItem } from '../data/business';

const renderIcon = (icon: WhyChooseItem['icon']) => {
  const iconClass = 'h-5 w-5 text-[#FF6A00]';
  switch (icon) {
    case 'eye':
      return <Eye className={iconClass} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'layers':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'car':
      return <Car className={iconClass} aria-hidden="true" />;
    case 'award':
      return <Award className={iconClass} aria-hidden="true" />;
  }
};

export const WhyChooseUs: React.FC = () => {
  return (
    <section
      aria-labelledby="why-choose-heading"
      className="bg-[#0A0A0A] py-20 sm:py-24 border-t border-[#BFC3C7]/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Heading Column */}
          <div className="lg:col-span-4">
            <p className="text-[12px] font-semibold tracking-[0.2em] text-[#FF6A00] uppercase">
              Our Standards
            </p>
            <h2
              id="why-choose-heading"
              className="font-display mt-2 text-[clamp(2.25rem,4vw,3.35rem)] leading-[0.98] tracking-[0.03em] text-[#F5F5F5]"
            >
              WHY CHOOSE NEW LIFE SUPREME WASH?
            </h2>
            <p className="mt-4 text-[15px] leading-[1.6] text-[#BFC3C7]">
              Straightforward service built around careful preparation, honest
              communication, and clean results inside and out.
            </p>
          </div>

          {/* 5 Hairline-Separated Points */}
          <div className="lg:col-span-8">
            <ul className="divide-y divide-[#BFC3C7]/14 border-t border-b border-[#BFC3C7]/14">
              {WHY_CHOOSE_ITEMS.map((item, idx) => (
                <li
                  key={item.id}
                  className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-center sm:gap-6"
                >
                  <div className="flex items-center gap-4 sm:col-span-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#16191D] border border-[#BFC3C7]/15">
                      {renderIcon(item.icon)}
                    </span>
                    <div className="flex items-baseline gap-2.5">
                      <span className="tabular-nums text-[11px] font-semibold text-[#BFC3C7]/70">
                        0{idx + 1}.
                      </span>
                      <h3 className="font-display text-[1.6rem] leading-none tracking-[0.03em] text-[#F5F5F5]">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-[14px] leading-[1.6] text-[#BFC3C7] sm:col-span-7">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
