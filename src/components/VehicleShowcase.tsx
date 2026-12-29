import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import {
  SHOWCASE_VEHICLES,
  type VehicleCategory,
} from '../data/business';
import { SafeImage } from './SafeImage';

const FILTER_OPTIONS: Array<'All' | VehicleCategory> = [
  'All',
  'Pickup Trucks',
  'SUVs',
  'Sedans',
];

const AUTOPLAY_INTERVAL_MS = 4800;

export const VehicleShowcase: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | VehicleCategory>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);
  const [isPausedByHover, setIsPausedByHover] = useState(false);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const filteredVehicles = useMemo(() => {
    if (selectedCategory === 'All') return SHOWCASE_VEHICLES;
    return SHOWCASE_VEHICLES.filter((v) => v.category === selectedCategory);
  }, [selectedCategory]);

  // Keep activeIndex safely in range when switching category filter
  const safeIndex = activeIndex < filteredVehicles.length ? activeIndex : 0;
  const activeVehicle = filteredVehicles[safeIndex];
  const prevIndex =
    (safeIndex - 1 + filteredVehicles.length) % filteredVehicles.length;
  const nextIndex = (safeIndex + 1) % filteredVehicles.length;
  const prevVehicle = filteredVehicles[prevIndex];
  const nextVehicle = filteredVehicles[nextIndex];

  const handleCategoryChange = (category: 'All' | VehicleCategory) => {
    setSelectedCategory(category);
    setActiveIndex(0);
  };

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % filteredVehicles.length);
  }, [filteredVehicles.length]);

  const goToPrev = useCallback(() => {
    setActiveIndex(
      (prev) => (prev - 1 + filteredVehicles.length) % filteredVehicles.length
    );
  }, [filteredVehicles.length]);

  useEffect(() => {
    if (!isAutoplay || isPausedByHover || filteredVehicles.length <= 1) {
      return;
    }
    const timer = window.setInterval(goToNext, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isAutoplay, isPausedByHover, filteredVehicles.length, goToNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchEndX.current = null;
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 48) {
      goToNext();
    } else if (distance < -48) {
      goToPrev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToPrev();
    }
  };

  return (
    <section
      id="vehicles"
      aria-labelledby="vehicles-heading"
      className="relative bg-[#0E1013] py-20 sm:py-24 lg:py-28 border-t border-[#BFC3C7]/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[12px] font-semibold tracking-[0.2em] text-[#FF6A00] uppercase">
              Vehicle Showcase
            </p>
            <h2
              id="vehicles-heading"
              className="font-display mt-2 text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[0.98] tracking-[0.03em] text-[#F5F5F5]"
            >
              EVERYDAY AMERICAN VEHICLES
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-[#BFC3C7]">
              Pickup trucks, SUVs, and daily sedans shown in classic factory paint tones.
              Illustrative showcase models only — not claims of customer vehicles serviced.
            </p>
          </div>

          {/* Interactive Category Filter Segmented Control */}
          <div
            role="tablist"
            aria-label="Filter showcase vehicles by body style"
            className="flex flex-wrap items-center gap-1 rounded-sm border border-[#BFC3C7]/16 bg-[#14171B] p-1 self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = selectedCategory === option;
              return (
                <button
                  key={option}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(option)}
                  className={`font-button min-h-[38px] rounded-sm px-3.5 py-2 text-[11px] font-semibold tracking-[0.08em] uppercase transition-colors whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-[#FF6A00] text-[#0A0A0A]'
                      : 'text-[#BFC3C7] hover:text-[#F5F5F5]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Carousel Stage */}
        <div
          className="mt-10 outline-none"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsPausedByHover(true)}
          onMouseLeave={() => setIsPausedByHover(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          aria-roledescription="carousel"
          aria-label="Illustrative American vehicle showcase"
        >
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
            {/* Adjacent Previous Preview (Desktop) */}
            <button
              type="button"
              onClick={goToPrev}
              aria-label={`View previous vehicle: ${prevVehicle.name}`}
              className="group relative hidden lg:block lg:col-span-2 aspect-[4/5] overflow-hidden rounded-sm border border-[#BFC3C7]/14 bg-[#14171A] text-left opacity-55 transition-all duration-200 hover:opacity-90 hover:border-[#FF6A00]/60 cursor-pointer"
            >
              <SafeImage
                src={prevVehicle.image}
                alt={prevVehicle.name}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                style={{
                  filter: prevVehicle.imageFilter,
                  objectPosition: prevVehicle.imagePosition,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3">
                <p className="text-[10px] tracking-[0.12em] text-[#BFC3C7] uppercase">
                  Prev
                </p>
                <p className="font-display text-lg tracking-[0.04em] text-[#F5F5F5] leading-tight">
                  {prevVehicle.name}
                </p>
              </div>
            </button>

            {/* Primary Featured Vehicle */}
            <div className="relative lg:col-span-8 overflow-hidden rounded-sm border border-[#BFC3C7]/16 bg-[#0A0A0A]">
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden">
                <SafeImage
                  key={activeVehicle.id}
                  src={activeVehicle.image}
                  alt={`${activeVehicle.name} in ${activeVehicle.colorName} — illustrative vehicle`}
                  loading="eager"
                  className="h-full w-full object-cover transition-all duration-500"
                  style={{
                    filter: activeVehicle.imageFilter,
                    objectPosition: activeVehicle.imagePosition,
                  }}
                  fallbackTitle={activeVehicle.name}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/25 to-transparent"
                />

                {/* Top counter + Autoplay Control */}
                <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-4">
                  <span className="tabular-nums text-[12px] font-semibold tracking-[0.14em] text-[#F5F5F5] bg-[#0A0A0A]/70 px-3 py-1.5 backdrop-blur-sm rounded-sm">
                    {String(safeIndex + 1).padStart(2, '0')} /{' '}
                    {String(filteredVehicles.length).padStart(2, '0')}
                  </span>

                  <button
                    type="button"
                    onClick={() => setIsAutoplay((prev) => !prev)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm bg-[#0A0A0A]/70 px-3 py-1.5 text-[11px] font-semibold tracking-[0.1em] text-[#F5F5F5] backdrop-blur-sm transition-colors hover:text-[#FF8C32] uppercase cursor-pointer"
                    aria-label={isAutoplay ? 'Pause slideshow' : 'Resume slideshow'}
                  >
                    {isAutoplay ? (
                      <>
                        <Pause className="h-3.5 w-3.5 text-[#FF6A00]" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 text-[#FF6A00]" aria-hidden="true" />
                        <span>Play</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Prev / Next Arrows */}
                <button
                  type="button"
                  onClick={goToPrev}
                  aria-label="Previous vehicle"
                  className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#0A0A0A]/75 border border-[#BFC3C7]/25 text-[#F5F5F5] backdrop-blur-sm transition-colors hover:border-[#FF6A00] hover:text-[#FF8C32] cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Next vehicle"
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#0A0A0A]/75 border border-[#BFC3C7]/25 text-[#F5F5F5] backdrop-blur-sm transition-colors hover:border-[#FF6A00] hover:text-[#FF8C32] cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>

                {/* Bottom Vehicle Details */}
                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] font-medium text-[#BFC3C7]">
                      <span className="text-[#FF6A00] font-semibold uppercase tracking-[0.12em]">
                        {activeVehicle.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-2 text-[#F5F5F5]">
                        <span
                          aria-hidden="true"
                          className="h-2.5 w-2.5 rounded-full border border-[#F5F5F5]/40 shrink-0"
                          style={{ backgroundColor: activeVehicle.colorHex }}
                        />
                        {activeVehicle.colorName}
                      </span>
                    </div>
                    <h3 className="font-display mt-1 text-[clamp(2rem,4vw,3.1rem)] leading-none tracking-[0.03em] text-[#F5F5F5]">
                      {activeVehicle.name}
                    </h3>
                  </div>
                  <p className="text-[12px] text-[#BFC3C7] sm:text-right">
                    {activeVehicle.note}
                  </p>
                </div>
              </div>
            </div>

            {/* Adjacent Next Preview (Desktop) */}
            <button
              type="button"
              onClick={goToNext}
              aria-label={`View next vehicle: ${nextVehicle.name}`}
              className="group relative hidden lg:block lg:col-span-2 aspect-[4/5] overflow-hidden rounded-sm border border-[#BFC3C7]/14 bg-[#14171A] text-left opacity-55 transition-all duration-200 hover:opacity-90 hover:border-[#FF6A00]/60 cursor-pointer"
            >
              <SafeImage
                src={nextVehicle.image}
                alt={nextVehicle.name}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                style={{
                  filter: nextVehicle.imageFilter,
                  objectPosition: nextVehicle.imagePosition,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3">
                <p className="text-[10px] tracking-[0.12em] text-[#BFC3C7] uppercase">
                  Next
                </p>
                <p className="font-display text-lg tracking-[0.04em] text-[#F5F5F5] leading-tight">
                  {nextVehicle.name}
                </p>
              </div>
            </button>
          </div>

          {/* Navigation Dots */}
          <div
            className="mt-6 flex items-center justify-center gap-2"
            role="tablist"
            aria-label="Select slide"
          >
            {filteredVehicles.map((vehicle, index) => {
              const isCurrent = index === safeIndex;
              return (
                <button
                  key={vehicle.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Show ${vehicle.name} (${vehicle.colorName})`}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                    isCurrent
                      ? 'w-8 bg-[#FF6A00]'
                      : 'w-2.5 bg-[#BFC3C7]/35 hover:bg-[#BFC3C7]/70'
                  }`}
                />
              );
            })}
          </div>

          {/* Clickable Vehicle Selector Strip */}
          <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {filteredVehicles.map((vehicle, index) => {
              const isCurrent = index === safeIndex;
              return (
                <button
                  key={vehicle.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`flex min-h-[58px] flex-col justify-between rounded-sm border px-3.5 py-2.5 text-left transition-colors duration-200 cursor-pointer ${
                    isCurrent
                      ? 'border-[#FF6A00] bg-[#1A1D22]'
                      : 'border-[#BFC3C7]/14 bg-[#121518] hover:border-[#BFC3C7]/40'
                  }`}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold tracking-[0.1em] text-[#BFC3C7] uppercase truncate">
                      {vehicle.category === 'Pickup Trucks' ? 'Truck' : vehicle.category.slice(0, -1)}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-full border border-[#F5F5F5]/35 shrink-0"
                      style={{ backgroundColor: vehicle.colorHex }}
                    />
                  </span>
                  <span
                    className={`mt-1 text-[13px] font-semibold leading-tight truncate ${
                      isCurrent ? 'text-[#FF8C32]' : 'text-[#F5F5F5]'
                    }`}
                  >
                    {vehicle.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
