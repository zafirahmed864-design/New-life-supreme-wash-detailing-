import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryCategory } from '../data/business';
import { SafeImage } from './SafeImage';

const GALLERY_FILTERS: GalleryCategory[] = [
  'All',
  'Interior',
  'Exterior',
  'Trucks',
  'SUVs',
  'Engine Bay',
];

export const Gallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const visibleItems = useMemo(() => {
    if (activeFilter === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleItems.length
    );
  }, [visibleItems.length]);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        showNext();
      } else if (e.key === 'ArrowLeft') {
        showPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showNext, showPrev]);

  const activeItem =
    lightboxIndex !== null && visibleItems[lightboxIndex]
      ? visibleItems[lightboxIndex]
      : null;

  const handleTouchStart = (e: React.TouchEvent) => {
    touchEndX.current = null;
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 48) {
      showNext();
    } else if (diff < -48) {
      showPrev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-[#0E1013] py-20 sm:py-24 lg:py-28 border-t border-[#BFC3C7]/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[12px] font-semibold tracking-[0.2em] text-[#FF6A00] uppercase">
              Gallery
            </p>
            <h2
              id="gallery-heading"
              className="font-display mt-2 text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[0.98] tracking-[0.03em] text-[#F5F5F5]"
            >
              STUDIO FINISH PHOTOGRAPHY
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-[#BFC3C7]">
              Explore interior, exterior, truck, SUV, and engine bay detailing imagery.
              Select any photograph to open the full lightbox view.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter gallery images"
            className="flex flex-wrap items-center gap-1 rounded-sm border border-[#BFC3C7]/16 bg-[#14171B] p-1 self-start lg:self-auto"
          >
            {GALLERY_FILTERS.map((cat) => {
              const selected = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveFilter(cat);
                    setLightboxIndex(null);
                  }}
                  className={`font-button min-h-[38px] rounded-sm px-3 py-1.5 text-[11px] font-semibold tracking-[0.08em] uppercase transition-colors whitespace-nowrap cursor-pointer ${
                    selected
                      ? 'bg-[#FF6A00] text-[#0A0A0A]'
                      : 'text-[#BFC3C7] hover:text-[#F5F5F5]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Responsive Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className={`group relative overflow-hidden rounded-sm border border-[#BFC3C7]/14 bg-[#14171B] text-left transition-colors duration-200 hover:border-[#FF6A00]/65 cursor-pointer ${
                activeFilter === 'All'
                  ? item.aspectClass || 'aspect-[4/3]'
                  : 'aspect-[4/3]'
              }`}
              aria-label={`Open lightbox for ${item.title}`}
            >
              <SafeImage
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                style={{ objectPosition: item.objectPosition || 'center center' }}
                fallbackTitle={item.title}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/85 via-[#0A0A0A]/10 to-transparent opacity-85 transition-opacity duration-200 group-hover:opacity-100"
              />
              <div className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-sm bg-[#0A0A0A]/70 text-[#F5F5F5] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="h-4 w-4 text-[#FF6A00]" aria-hidden="true" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#FF6A00] uppercase">
                  {item.category}
                </p>
                <p className="font-display mt-0.5 text-xl leading-tight tracking-[0.03em] text-[#F5F5F5]">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeItem.title} image preview`}
          onClick={closeLightbox}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/95 p-4 sm:p-6 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-sm border border-[#BFC3C7]/20 bg-[#121519]"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-[#BFC3C7]/14 px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#FF6A00] uppercase">
                  {activeItem.category}
                </p>
                <h3 className="font-display text-2xl tracking-[0.03em] text-[#F5F5F5] truncate">
                  {activeItem.title}
                </h3>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="tabular-nums text-[12px] text-[#BFC3C7]">
                  {lightboxIndex + 1} / {visibleItems.length}
                </span>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#BFC3C7]/25 text-[#F5F5F5] transition-colors hover:border-[#FF6A00] hover:text-[#FF8C32] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Image Stage */}
            <div className="relative flex items-center justify-center bg-[#0A0A0A]">
              <SafeImage
                src={activeItem.image}
                alt={activeItem.alt}
                loading="eager"
                className="max-h-[70vh] w-full object-contain"
                style={{ objectPosition: activeItem.objectPosition || 'center center' }}
                fallbackTitle={activeItem.title}
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#BFC3C7]/25 bg-[#0A0A0A]/80 text-[#F5F5F5] transition-colors hover:border-[#FF6A00] hover:text-[#FF8C32] cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#BFC3C7]/25 bg-[#0A0A0A]/80 text-[#F5F5F5] transition-colors hover:border-[#FF6A00] hover:text-[#FF8C32] cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption */}
            <div className="border-t border-[#BFC3C7]/14 px-4 py-3 sm:px-6">
              <p className="text-[13px] text-[#BFC3C7]">{activeItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
