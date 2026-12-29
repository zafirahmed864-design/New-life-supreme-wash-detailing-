import React, { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { MEDIA } from '../data/business';
import { SafeImage } from './SafeImage';

export const BeforeAfter: React.FC = () => {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(96, Math.max(4, rawPct));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDraggingRef.current) {
      isDraggingRef.current = false;
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(4);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(96);
    }
  };

  return (
    <section
      id="comparison"
      aria-labelledby="comparison-heading"
      className="bg-[#0E1013] py-20 sm:py-24 lg:py-28 border-t border-[#BFC3C7]/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Editorial Copy */}
          <div className="lg:col-span-4">
            <p className="text-[12px] font-semibold tracking-[0.2em] text-[#FF6A00] uppercase">
              Finish Preview
            </p>
            <h2
              id="comparison-heading"
              className="font-display mt-2 text-[clamp(2.25rem,4vw,3.35rem)] leading-[0.98] tracking-[0.03em] text-[#F5F5F5]"
            >
              BEFORE &amp; AFTER COMPARISON
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#BFC3C7]">
              Drag the center handle left or right to compare a dusty, road-worn exterior
              against a freshly detailed glossy finish.
            </p>
            <p className="mt-4 border-t border-[#BFC3C7]/14 pt-4 text-[12px] leading-[1.6] text-[#BFC3C7]/90">
              Illustrative comparison preview — not an actual customer vehicle.
            </p>

            {/* Quick preset toggles */}
            <div className="mt-6 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPosition(16)}
                className="font-button min-h-[40px] rounded-sm border border-[#BFC3C7]/25 px-3.5 py-2 text-[11px] font-semibold tracking-[0.08em] text-[#F5F5F5] transition-colors hover:border-[#FF6A00] cursor-pointer"
              >
                Show After
              </button>
              <button
                type="button"
                onClick={() => setPosition(50)}
                className="font-button min-h-[40px] rounded-sm border border-[#BFC3C7]/25 px-3.5 py-2 text-[11px] font-semibold tracking-[0.08em] text-[#F5F5F5] transition-colors hover:border-[#FF6A00] cursor-pointer"
              >
                50 / 50
              </button>
              <button
                type="button"
                onClick={() => setPosition(84)}
                className="font-button min-h-[40px] rounded-sm border border-[#BFC3C7]/25 px-3.5 py-2 text-[11px] font-semibold tracking-[0.08em] text-[#F5F5F5] transition-colors hover:border-[#FF6A00] cursor-pointer"
              >
                Show Before
              </button>
            </div>
          </div>

          {/* Interactive Comparison Slider */}
          <div className="lg:col-span-8">
            <div
              ref={containerRef}
              role="slider"
              tabIndex={0}
              aria-label="Before and after finish comparison slider"
              aria-valuemin={4}
              aria-valuemax={96}
              aria-valuenow={Math.round(position)}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onKeyDown={handleKeyDown}
              className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-sm border border-[#BFC3C7]/20 bg-[#0A0A0A] touch-none cursor-ew-resize"
            >
              {/* AFTER Layer (Natural glossy photograph) */}
              <SafeImage
                src={MEDIA.exteriorRed}
                alt="After detailing preview showing freshly washed glossy deep red sedan and clean wheels"
                loading="lazy"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                fallbackTitle="After Detailing Preview"
              />

              {/* BEFORE Layer (Natural dusty/mud-splattered matched photograph) */}
              <div
                className="pointer-events-none absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              >
                <SafeImage
                  src={MEDIA.exteriorBeforeNatural}
                  alt="Before detailing preview showing the same red sedan covered in natural road dust, pollen, and mud splatter"
                  loading="lazy"
                  className="h-full w-full object-cover"
                  fallbackTitle="Before Detailing Preview"
                />
              </div>

              {/* Clean Labels */}
              <span className="pointer-events-none absolute top-4 left-4 rounded-sm bg-[#0A0A0A]/80 px-3 py-1.5 font-button text-[11px] font-semibold tracking-[0.14em] text-[#F5F5F5] uppercase backdrop-blur-sm">
                Before
              </span>
              <span className="pointer-events-none absolute top-4 right-4 rounded-sm bg-[#FF6A00] px-3 py-1.5 font-button text-[11px] font-semibold tracking-[0.14em] text-[#0A0A0A] uppercase">
                After
              </span>

              {/* Divider Line & Draggable Handle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-[2px] bg-[#F5F5F5]/90 shadow-[0_0_8px_rgba(0,0,0,0.65)]"
                style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
              >
                <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#0A0A0A] bg-[#FF6A00] text-[#0A0A0A] shadow-lg">
                  <MoveHorizontal className="h-5 w-5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
